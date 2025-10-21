const tf = require('@tensorflow/tfjs-node');

// Minimal sample model: a tiny dense network to estimate resource needs based
// on normalized inputs: soilMoisture (0-1), cropStage (0-1), season (0-1),
// areaHectares (0-...) -> predicted waterNeededLiters and fertilizerKg.

let model;

function buildModel() {
  const m = tf.sequential();
  m.add(tf.layers.dense({ units: 16, activation: 'relu', inputShape: [4] }));
  m.add(tf.layers.dense({ units: 8, activation: 'relu' }));
  m.add(tf.layers.dense({ units: 2 }));
  m.compile({ optimizer: tf.train.adam(0.01), loss: 'meanSquaredError' });
  return m;
}

async function ensureModel() {
  if (!model) {
    model = buildModel();
    // quick synthetic warmup training for demo purposes
    const xs = tf.randomUniform([64, 4]);
    const ys = tf.matMul(xs, tf.tensor2d([[50], [30], [20], [10]])).concat(
      tf.matMul(xs, tf.tensor2d([[5], [3], [2], [1]])), 1
    );
    await model.fit(xs, ys, { epochs: 20, verbose: 0 });
  }
  return model;
}

function normalizeInput({ soilMoisturePct, cropStage, seasonIndex, areaHectares }) {
  const moisture = Math.max(0, Math.min(1, (soilMoisturePct ?? 50) / 100));
  const stage = Math.max(0, Math.min(1, (cropStage ?? 0.5)));
  const season = Math.max(0, Math.min(1, (seasonIndex ?? 0.5)));
  const area = Math.max(0, (areaHectares ?? 1) / 10);
  return [moisture, stage, season, area];
}

async function predictResourceNeeds(input) {
  const m = await ensureModel();
  const features = normalizeInput(input);
  const pred = m.predict(tf.tensor2d([features]));
  const [waterLiters, fertilizerKg] = (await pred.array())[0];
  pred.dispose();
  return {
    waterNeededLiters: Math.max(0, Math.round(waterLiters)),
    fertilizerKg: Math.max(0, Math.round(fertilizerKg)),
  };
}

module.exports = { predictResourceNeeds };
