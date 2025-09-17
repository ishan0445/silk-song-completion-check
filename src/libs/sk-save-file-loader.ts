import aesJS from "@/libs/aes-js";

const CSHARP_HEADER = [0, 1, 0, 0, 0, 255, 255, 255, 255, 1, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0];

const BASE64_ARRAY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
  .split("")
  .map(c => c.charCodeAt(0));
const BASE64_DECODE_TABLE = new Map(BASE64_ARRAY.map((ord, i) => [ord, i]));

const AES_KEY = new TextEncoder().encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
const ECB_STREAM_CIPHER = new aesJS.ModeOfOperation.ecb(AES_KEY);

export async function loadSaveFile(file: File): Promise<any> {
    const arrayBuffer = await file.arrayBuffer();
    let inputArrayBuffer = new Uint8Array(arrayBuffer);

  // remove headers
  inputArrayBuffer = removeHeaders(inputArrayBuffer);

  // base64 decode
  inputArrayBuffer = base64Decode(inputArrayBuffer);

  // AES decrypt
  inputArrayBuffer = aesDecryption(inputArrayBuffer);

  // convert to string
  const decodedString = new TextDecoder().decode(inputArrayBuffer);

  // try to parse
  const parsed = JSON.parse(decodedString);

  return parsed;
}

function removeHeaders(buffer: Uint8Array, csHeader = CSHARP_HEADER): Uint8Array<ArrayBuffer> {
  buffer = buffer.subarray(csHeader.length, buffer.length - 1);
  let lengthCount = 0;
  for (let i = 0; i < 5; i++) {
    lengthCount++;
    if ((buffer[i] & 0x80) === 0) break;
  }
  return buffer.subarray(lengthCount) as Uint8Array<ArrayBuffer>;
}

function base64Decode(buffer: Uint8Array) {
  buffer = new Uint8Array(buffer).slice();
  buffer = buffer.map(v => BASE64_DECODE_TABLE.get(v) ?? 0);

  let p = buffer.indexOf(64);
  let end = p !== -1 ? p : buffer.length;
  buffer = buffer.subarray(0, end);

  const output = new Uint8Array((3 * buffer.length) / 4);
  const continuous = Math.floor(buffer.length / 4) * 4;

  for (let i = 0; i < continuous; i += 4) {
    let k = (3 * i) / 4;
    output[k] = (buffer[i] << 2) | (buffer[i + 1] >> 4);
    output[k + 1] = ((buffer[i + 1] & 0x0F) << 4) | (buffer[i + 2] >> 2);
    output[k + 2] = ((buffer[i + 2] & 0x03) << 6) | buffer[i + 3];
  }
  if (buffer[continuous] !== undefined) {
    let k = (3 * continuous) / 4;
    output[k] = (buffer[continuous] << 2) | (buffer[continuous + 1] >> 4);
    if (buffer[continuous + 2] !== undefined) {
      output[k + 1] =
        ((buffer[continuous + 1] & 0x0F) << 4) | (buffer[continuous + 2] >> 2);
    }
  }

  return output;
}

function aesDecryption(buffer: Uint8Array, cipherObject = ECB_STREAM_CIPHER) {
  let output = cipherObject.decrypt(buffer);
  return output.subarray(0, -output[output.length - 1]);
}
