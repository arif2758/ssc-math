// src/types/global.d.ts

import { Mongoose } from "mongoose";

declare global {
  var mongoose: {
    promise: Promise<Mongoose> | null;
    conn: Mongoose | null;
  };

  interface Window {
    MSStream?: boolean;
  }
}

declare module "*.css";
declare module "*.scss";
declare module "*.sass";

export {};