import { Config } from "@remotion/cli/config";

Config.setChromiumOpenGlRenderer("angle");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(82);
Config.setX264Preset("veryfast");
Config.setOverwriteOutput(true);
