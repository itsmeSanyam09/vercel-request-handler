"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const aws_sdk_1 = require("aws-sdk");
const dotenv_1 = __importDefault(require("dotenv"));
const cors_1 = __importDefault(require("cors"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
const config = {
    bucket: `${process.env.bucket_name}`,
};
const s3 = new aws_sdk_1.S3({
    credentials: {
        accessKeyId: `${process.env.accessKeyId}`,
        secretAccessKey: `${process.env.secretAccessKey}`,
    },
    endpoint: `${process.env.bucket_endpoint}`,
    region: "ap-northeast-1",
    s3ForcePathStyle: true,
});
app.get("/*", (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    //id.vercelorsomething.com //to extract id
    const host = req.hostname;
    const id = host.split(".")[0];
    const filePath = req.path;
    try {
        const contents = yield s3
            .getObject({
            Bucket: config.bucket,
            Key: `dist/${id}${filePath}`,
        })
            .promise();
        const type = filePath.endsWith("html")
            ? "text/html"
            : filePath.endsWith("css")
                ? "text/css"
                : "application/javascript";
        res.set("Content-type", type);
        res.send(contents.Body);
        console.log("sent");
    }
    catch (error) {
        res.send({ error: error });
    }
}));
app.listen(process.env.PORT);
