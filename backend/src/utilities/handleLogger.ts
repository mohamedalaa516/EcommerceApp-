import pino from "pino"
export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  timestamp: pino.stdTimeFunctions.isoTime,
  base: null,
  transport: {
    targets: [
      {
        target: "pino-pretty",
        options: { colorize: true },
        level: "debug",
      },
      {
        target: "pino/file",
        options: { destination: "./logs/app.log" },
        level: "info",
      }


    ]
  },
  redact: {
    paths: ["password", "user.creditCard", "*.sensitive"],
    censor: "[REDACTED]",
  },
})

