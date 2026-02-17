const express = require("express");
const mqtt = require("mqtt");

const app = express();
app.use(express.json());

const brokerUrl = "mqtts://3682f13d16b7446aa59d10afec4b65c2.s1.eu.hivemq.cloud:8883";

const mqttClient = mqtt.connect(brokerUrl, {
  username: "esp32_shop",
  password: "Manzzaum2199#",
  rejectUnauthorized: true
});

mqttClient.on("connect", () => {
  console.log("Connected to HiveMQ");
});

mqttClient.on("error", (err) => {
  console.error("MQTT Error:", err);
});

app.get("/ping", (req, res) => {
  res.send("OK");
});

app.post("/publish", (req, res) => {

  const payload = JSON.stringify(req.body);

  mqttClient.publish("shop/manan/payments", payload, { qos: 0 }, (err) => {
    if (err) {
      return res.status(500).send("Publish Failed");
    }
    res.send("Message Sent");
  });

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
