import fs from "fs";
const fsPromise = fs.promises;

// async function log(logData) {
//   try {
//     logData = `\n ${new Date().toString()} . Log Data: ${logData}`;
//     await fsPromise.appendFile("log.txt", logData);
//   } catch (err) {
//     console.log(err);
//   }
// }

import winston from "winston";

export const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  defaultMeta: { service: "request-logging" },
  transports: [
    new winston.transports.File({ filename: "logs.txt" }),
    new winston.transports.File({
      filename: "error.log",
      level: "error",
    }),
  ],
});

export const loggerMiddleware = (req, res, next) => {
  if (!req.url.includes("signin")) {
    const body =
      req.body && Object.keys(req.body).length > 0 ? req.body : "No Body";

    const logData = `${req.method} ${req.url} - ${JSON.stringify(body)}`;
    // await log(logData);
    logger.info(logData);
  }
  next();
};
