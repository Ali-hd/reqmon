import { createRequire as __reqmonCreateRequire } from 'node:module';
const require = __reqmonCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES2 = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES2.push("blob");
    module.exports = {
      BINARY_TYPES: BINARY_TYPES2,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer2(data) {
      toBuffer2.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (data instanceof ArrayBuffer) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer2.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer: toBuffer2,
      unmask: _unmask
    };
    if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib2 = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var kError = /* @__PURE__ */ Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num = +value;
                if (!Number.isInteger(num) || num < 8 || num > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num = +value;
              if (!Number.isInteger(num) || num < 8 || num > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib2.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib2.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib2.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib2.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES: BINARY_TYPES2,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES2[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer: toBuffer2 } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) return [target, data];
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer2(data);
          byteLength = data.length;
          readOnly = toBuffer2.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer2(data);
          byteLength = data.length;
          readOnly = toBuffer2.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer2(data);
          byteLength = data.length;
          readOnly = toBuffer2.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer2(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType2 = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType2] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType2];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent2 = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent2.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent2("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent: MessageEvent2
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format2(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format: format2, parse };
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https2 = __require("https");
    var http3 = __require("http");
    var net3 = __require("net");
    var tls3 = __require("tls");
    var { randomBytes: randomBytes2, createHash } = __require("crypto");
    var { Duplex, Readable: Readable2 } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES: BINARY_TYPES2,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format: format2, parse } = require_extension();
    var { toBuffer: toBuffer2 } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES2[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          initAsClient(this, address, protocols, options);
        } else {
          this._autoPong = options.autoPong;
          this._closeTimeout = options.closeTimeout;
          this._isServer = true;
        }
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES2.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      websocket._autoPong = opts.autoPong;
      websocket._closeTimeout = opts.closeTimeout;
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:") {
        parsedUrl.protocol = "ws:";
      } else if (parsedUrl.protocol === "https:") {
        parsedUrl.protocol = "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes2(16).toString("base64");
      const request = isSecure ? https2.request : http3.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format2({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
      }
      if (isIpcUrl) {
        const parts = opts.path.split(":");
        opts.socketPath = parts[0];
        opts.path = parts[1];
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location2 = res.headers.location;
        const statusCode = res.statusCode;
        if (location2 && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location2, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location2}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net3.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net3.isIP(options.host) ? "" : options.host;
      }
      return tls3.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer2(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeMessage = reason;
      websocket._closeCode = code;
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong) websocket.pong(data, !this._isServer, NOOP);
      websocket.emit("ping", data);
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "node_modules/.pnpm/ws@8.22.0/node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http3 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http3.createServer((req, res) => {
            const body = http3.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== 13 && version !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http3.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http3.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/.pnpm/ms@2.1.3/node_modules/ms/index.js"(exports, module) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/common.js
var require_common = __commonJS({
  "node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/common.js"(exports, module) {
    function setup(env) {
      createDebug.debug = createDebug;
      createDebug.default = createDebug;
      createDebug.coerce = coerce;
      createDebug.disable = disable;
      createDebug.enable = enable;
      createDebug.enabled = enabled;
      createDebug.humanize = require_ms();
      createDebug.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug[key] = env[key];
      });
      createDebug.names = [];
      createDebug.skips = [];
      createDebug.formatters = {};
      function selectColor(namespace) {
        let hash = 0;
        for (let i = 0; i < namespace.length; i++) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
      }
      createDebug.selectColor = selectColor;
      function createDebug(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug2(...args) {
          if (!debug2.enabled) {
            return;
          }
          const self = debug2;
          const curr = Number(/* @__PURE__ */ new Date());
          const ms = curr - (prevTime || curr);
          self.diff = ms;
          self.prev = prevTime;
          self.curr = curr;
          prevTime = curr;
          args[0] = createDebug.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format2) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug.formatters[format2];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug.formatArgs.call(self, args);
          const logFn = self.log || createDebug.log;
          logFn.apply(self, args);
        }
        debug2.namespace = namespace;
        debug2.useColors = createDebug.useColors();
        debug2.color = createDebug.selectColor(namespace);
        debug2.extend = extend;
        debug2.destroy = createDebug.destroy;
        Object.defineProperty(debug2, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug.namespaces) {
              namespacesCache = createDebug.namespaces;
              enabledCache = createDebug.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug.init === "function") {
          createDebug.init(debug2);
        }
        return debug2;
      }
      function extend(namespace, delimiter) {
        const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug.save(namespaces);
        createDebug.namespaces = namespaces;
        createDebug.names = [];
        createDebug.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug.skips.push(ns.slice(1));
          } else {
            createDebug.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug.names,
          ...createDebug.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug.enable(createDebug.load());
      return createDebug;
    }
    module.exports = setup;
  }
});

// node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/browser.js
var require_browser = __commonJS({
  "node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/browser.js"(exports, module) {
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.storage = localstorage();
    exports.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports.storage.setItem("debug", namespaces);
        } else {
          exports.storage.removeItem("debug");
        }
      } catch (error) {
      }
    }
    function load() {
      let r;
      try {
        r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
      } catch (error) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  }
});

// node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/node.js
var require_node = __commonJS({
  "node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/node.js"(exports, module) {
    var tty = __require("tty");
    var util = __require("util");
    exports.init = init;
    exports.log = log;
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.destroy = util.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = __require("supports-color");
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error) {
    }
    exports.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports.inspectOpts ? Boolean(exports.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log(...args) {
      return process.stderr.write(util.formatWithOptions(exports.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug2) {
      debug2.inspectOpts = {};
      const keys = Object.keys(exports.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug2.inspectOpts[keys[i]] = exports.inspectOpts[keys[i]];
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts);
    };
  }
});

// node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/index.js
var require_src = __commonJS({
  "node_modules/.pnpm/debug@4.4.3/node_modules/debug/src/index.js"(exports, module) {
    if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
      module.exports = require_browser();
    } else {
      module.exports = require_node();
    }
  }
});

// src/agent/index.ts
import { mkdirSync as mkdirSync2 } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join as join2, resolve } from "node:path";

// src/shared/types.ts
var appliesToServer = (rule) => rule.scope !== "browser";
var DEFAULT_SETTINGS = {
  enabled: true,
  consoleLogging: true,
  stripCsp: false,
  serverAgent: false,
  agentPort: 9234,
  disableCors: false,
  corsPages: ["localhost", "127.0.0.1"]
};

// src/agent/bridge.ts
import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, unwatchFile, watchFile, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";

// node_modules/.pnpm/ws@8.22.0/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/shared/agentProtocol.ts
var AGENT_PROTOCOL = 1;

// src/agent/engine.ts
import * as zlib from "node:zlib";

// src/shared/match.ts
var SCHEME = "^[a-zA-Z][a-zA-Z0-9+.-]*://";
var AUTHORITY_CHARS = "[^/?#]*";
var AUTHORITY_END = "(?:[/?#]|$)";
var escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var parseRegexLiteral = (value) => {
  const literal = value.match(/^\/(.*)\/([dgimsuy]*)$/s);
  return literal ? { pattern: literal[1], flags: literal[2] } : { pattern: value, flags: "" };
};
var countCaptureGroups = (pattern) => {
  try {
    return (new RegExp(`${pattern}|`).exec("")?.length ?? 1) - 1;
  } catch {
    return 0;
  }
};
var wildcard = (value, star) => value.split("*").map(escapeRegex).join(star);
var ok = (pattern, caseSensitive, groups = 0) => ({
  ok: true,
  value: { pattern, caseSensitive, groups }
});
var compileUrl = (operator, value) => {
  switch (operator) {
    case "equals":
      return ok(`^${escapeRegex(value)}$`, true);
    case "contains":
      return ok(escapeRegex(value), true);
    case "wildcard": {
      const stars = value.split("*").length - 1;
      return ok(`^${wildcard(value, "(.*)")}$`, true, stars);
    }
    case "regex": {
      const { pattern, flags } = parseRegexLiteral(value);
      if (!pattern) return { ok: false, error: "Regex is empty" };
      try {
        new RegExp(pattern, flags.replace(/[gy]/g, ""));
      } catch (e) {
        return { ok: false, error: `Invalid regex: ${e.message}` };
      }
      return ok(pattern, !flags.includes("i"), countCaptureGroups(pattern));
    }
  }
};
var compileHost = (operator, rawValue) => {
  const value = rawValue.trim().toLowerCase();
  const port = value.includes(":") ? "" : "(?::[0-9]+)?";
  const prefix = `${SCHEME}(?:[^/?#@]*@)?`;
  switch (operator) {
    case "equals":
      return ok(`${prefix}${escapeRegex(value)}${port}${AUTHORITY_END}`, false);
    case "contains":
      return ok(`${prefix}${AUTHORITY_CHARS}${escapeRegex(value)}${AUTHORITY_CHARS}${AUTHORITY_END}`, false);
    case "wildcard": {
      const stars = value.split("*").length - 1;
      return ok(`${prefix}${wildcard(value, "([^/?#]*)")}${port}${AUTHORITY_END}`, false, stars);
    }
    case "regex":
      return { ok: false, error: "Regex is only supported when matching the full URL" };
  }
};
var compilePath = (operator, rawValue) => {
  const value = rawValue.trim();
  const prefix = `${SCHEME}${AUTHORITY_CHARS}`;
  const absolute = value.startsWith("/") ? value : `/${value}`;
  switch (operator) {
    case "equals":
      return ok(`${prefix}${escapeRegex(absolute)}(?:[?#]|$)`, true);
    case "contains":
      return value.startsWith("/") ? ok(`${prefix}(?:/[^?#]*)?${escapeRegex(value)}[^?#]*(?:[?#]|$)`, true) : ok(`${prefix}/[^?#]*${escapeRegex(value)}[^?#]*(?:[?#]|$)`, true);
    case "wildcard": {
      const stars = absolute.split("*").length - 1;
      return ok(`${prefix}${wildcard(absolute, "([^?#]*)")}(?:[?#]|$)`, true, stars);
    }
    case "regex":
      return { ok: false, error: "Regex is only supported when matching the full URL" };
  }
};
var compileCondition = (condition) => {
  if (!condition.value.trim()) return ok(".*", true);
  switch (condition.key) {
    case "url":
      return compileUrl(condition.operator, condition.value);
    case "host":
      return compileHost(condition.operator, condition.value);
    case "path":
      return compilePath(condition.operator, condition.value);
  }
};
var toRegExp = (compiled) => new RegExp(compiled.pattern, compiled.caseSensitive ? "" : "i");
var hostMatchesDomain = (host, domain) => {
  const d = domain.trim().toLowerCase();
  const h = host.toLowerCase();
  return !!d && (h === d || h.endsWith(`.${d}`));
};
var matchesFilters = (condition, request) => {
  if (condition.methods?.length && !condition.methods.includes(request.method.toUpperCase())) {
    return false;
  }
  if (condition.pageDomains?.length) {
    const pageHost = request.pageHost;
    if (!pageHost || !condition.pageDomains.some((d) => hostMatchesDomain(pageHost, d))) return false;
  }
  if (condition.resourceTypes?.length && request.resourceType) {
    if (!condition.resourceTypes.includes(request.resourceType)) return false;
  }
  return true;
};
var substituteGroups = (template, match) => template.replace(/\$([0-9])/g, (whole, n) => match && match[Number(n)] !== void 0 ? match[Number(n)] : whole);

// src/shared/rules.ts
var RULE_TYPE_LABELS = {
  response: "Mock / Modify Response",
  requestBody: "Modify Request Body",
  delay: "Delay Request",
  redirect: "Redirect",
  replace: "Replace in URL",
  queryParams: "Query Params",
  headers: "Modify Headers",
  block: "Block Request"
};
var displayName = (rule) => rule.name.trim() || `${RULE_TYPE_LABELS[rule.type]} rule`;
var STATUS_TEXT = {
  200: "OK",
  201: "Created",
  202: "Accepted",
  204: "No Content",
  301: "Moved Permanently",
  302: "Found",
  304: "Not Modified",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  405: "Method Not Allowed",
  409: "Conflict",
  422: "Unprocessable Entity",
  429: "Too Many Requests",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
  504: "Gateway Timeout"
};

// src/shared/urlRules.ts
var applyUrlRule = (rule, url) => {
  const compiled = compileCondition(rule.condition);
  if (!compiled.ok) return null;
  const regex = toRegExp(compiled.value);
  const match = regex.exec(url);
  if (!match) return null;
  switch (rule.type) {
    case "redirect":
      return substituteGroups(rule.destination, match);
    case "replace":
      return url.replace(regex, rule.replacement);
    case "queryParams": {
      const next = new URL(url);
      if (rule.removeAll) next.search = "";
      for (const p of rule.removeAll ? [] : rule.params) {
        if (!p.name.trim()) continue;
        if (p.action === "remove") next.searchParams.delete(p.name.trim());
        else next.searchParams.set(p.name.trim(), p.value);
      }
      return next.href;
    }
    default:
      return null;
  }
};

// src/shared/userCode.ts
var parseJson = (text) => {
  if (text === void 0) return void 0;
  try {
    return JSON.parse(text);
  } catch {
    return void 0;
  }
};
var looksLikeJson = (text) => parseJson(text) !== void 0 && /^\s*[[{"]/.test(text);
var serializeBody = (value) => typeof value === "string" ? value : value === void 0 || value === null ? "" : JSON.stringify(value);
var fnCache = /* @__PURE__ */ new Map();
var compileUserFunction = (code) => {
  const cached = fnCache.get(code);
  if (cached) return cached;
  let fn;
  try {
    fn = new Function(`"use strict";
return (${code}
);`)();
  } catch (e) {
    if (!(e instanceof SyntaxError)) throw e;
    fn = new Function("args", code);
  }
  if (typeof fn !== "function") throw new TypeError("Rule code must be a function");
  fnCache.set(code, fn);
  return fn;
};

// src/agent/engine.ts
var INTERNAL_HEADER = "x-reqmon-internal";
var MAX_BODY = 512e3;
var MAX_ENCODED_BODY = 2e6;
var NULL_BODY_STATUSES = /* @__PURE__ */ new Set([101, 103, 204, 205, 304]);
var UNSENDABLE_HEADERS = ["host", "connection", "content-length", "transfer-encoding", "keep-alive", "upgrade", "expect"];
var BINARY_TYPES = /^(image|audio|video|font)\/|octet-stream|zip|pdf|protobuf|event-stream/i;
var sleep = (ms) => new Promise((resolve2) => setTimeout(resolve2, ms));
var canHaveBody = (method) => method !== "GET" && method !== "HEAD";
var headerList = (headers) => {
  const list = [];
  headers.forEach((value, name) => name !== INTERNAL_HEADER && list.push({ name, value }));
  return list;
};
var applyHeaderMods = (headers, mods) => {
  for (const mod of mods) {
    const name = mod.name.trim();
    if (!name) continue;
    if (mod.action === "remove") headers.delete(name);
    else if (mod.action === "append") headers.append(name, mod.value);
    else headers.set(name, mod.value);
  }
};
var readBytes = async (body, limit) => {
  const reader = body.getReader();
  const chunks = [];
  let size = 0;
  try {
    while (size < limit) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      size += value.length;
    }
  } finally {
    reader.cancel().catch(() => void 0);
  }
  const bytes = new Uint8Array(Math.min(size, limit));
  let offset = 0;
  for (const chunk of chunks) {
    const part = chunk.subarray(0, bytes.length - offset);
    bytes.set(part, offset);
    offset += part.length;
    if (offset >= bytes.length) break;
  }
  return { bytes, truncated: size >= limit };
};
var SYNC_FLUSH = { finishFlush: zlib.constants.Z_SYNC_FLUSH };
var decompress = (bytes, encoding) => {
  switch (encoding) {
    case "gzip":
    case "x-gzip":
      return zlib.gunzipSync(bytes, SYNC_FLUSH);
    case "deflate":
      try {
        return zlib.inflateSync(bytes, SYNC_FLUSH);
      } catch {
        return zlib.inflateRawSync(bytes, SYNC_FLUSH);
      }
    case "br":
      return zlib.brotliDecompressSync(bytes, { finishFlush: zlib.constants.BROTLI_OPERATION_FLUSH });
    case "zstd":
      return typeof zlib.zstdDecompressSync === "function" ? zlib.zstdDecompressSync(bytes) : void 0;
    default:
      return void 0;
  }
};
var readCapped = async (body, contentType, contentEncoding = null) => {
  if (!body || contentType && BINARY_TYPES.test(contentType)) return { truncated: false };
  const encodings = (contentEncoding ?? "").split(",").map((e) => e.trim().toLowerCase()).filter((e) => e && e !== "identity");
  if (!encodings.length) {
    const { bytes: bytes2, truncated } = await readBytes(body, MAX_BODY);
    return { text: new TextDecoder().decode(bytes2), truncated };
  }
  const read = await readBytes(body, MAX_ENCODED_BODY);
  let bytes = read.bytes;
  try {
    for (const encoding of encodings.reverse()) {
      bytes = decompress(bytes, encoding);
      if (!bytes) return { truncated: false };
    }
  } catch {
    return { truncated: false };
  }
  return {
    text: new TextDecoder().decode(bytes.subarray(0, MAX_BODY)),
    truncated: read.truncated || bytes.length > MAX_BODY
  };
};
var createEngine = ({ realFetch, emit, log, captureBodies }) => {
  let active = [];
  let consoleLogging = true;
  const pending = /* @__PURE__ */ new Map();
  const internal = /* @__PURE__ */ new Set();
  const setRules = (rules, settings) => {
    consoleLogging = settings.consoleLogging;
    active = settings.enabled ? rules.filter((rule) => rule.enabled && appliesToServer(rule)).flatMap((rule) => {
      const compiled = compileCondition(rule.condition);
      return compiled.ok ? [{ rule, regex: toRegExp(compiled.value) }] : [];
    }) : [];
  };
  const finish = (requestId, url, method, entry, response) => {
    pending.delete(requestId);
    emit({
      id: `${process.pid}-${requestId}`,
      pid: process.pid,
      time: entry.started,
      durationMs: Date.now() - entry.started,
      url,
      method,
      status: response.status,
      statusText: response.statusText,
      requestHeaders: entry.requestHeaders,
      requestBody: entry.requestBody,
      responseHeaders: response.headers,
      responseBody: response.body,
      responseBodyTruncated: response.truncated || void 0,
      error: response.error,
      mocked: entry.mocked,
      hits: entry.hits
    });
  };
  const runCode = async (rule, args) => {
    try {
      return { ok: true, value: await compileUserFunction(rule.body)(args) };
    } catch (error) {
      log(`code in rule "${displayName(rule)}" failed: ${String(error)}`);
      return { ok: false, error };
    }
  };
  const onRequest = async ({ request, requestId, controller }) => {
    if (request.headers.has(INTERNAL_HEADER)) {
      request.headers.delete(INTERNAL_HEADER);
      internal.add(requestId);
      return;
    }
    const url = request.url;
    const method = request.method.toUpperCase();
    const entry = { started: Date.now(), requestHeaders: headerList(request.headers), hits: [], mocked: false };
    pending.set(requestId, entry);
    for (const [id, old] of pending) if (entry.started - old.started > 3e5) pending.delete(id);
    try {
      const matching = active.filter(
        ({ rule, regex }) => regex.test(url) && matchesFilters(rule.condition, { url, method, resourceType: "xmlhttprequest" })
      );
      if (canHaveBody(method) && request.body && (matching.length || captureBodies())) {
        entry.requestBody = (await readCapped(request.clone().body, request.headers.get("content-type"), request.headers.get("content-encoding"))).text;
      }
      if (!matching.length) return;
      const first = (...types) => matching.find(({ rule }) => types.includes(rule.type))?.rule;
      const hit = (rule, effect) => {
        entry.hits.push({ ruleId: rule.id, ruleName: displayName(rule), ruleType: rule.type, effect });
        if (consoleLogging) log(`${effect}: ${method} ${url} (rule "${displayName(rule)}")`);
      };
      const responseRule = first("response");
      const delay = first("delay");
      if (delay?.type === "delay") {
        hit(delay, `delayed ${delay.delayMs} ms`);
        await sleep(delay.delayMs);
      }
      const urlRule = first("block", "redirect", "replace", "queryParams");
      if (urlRule?.type === "block" && !responseRule?.serveWithoutRequest) {
        hit(urlRule, "blocked");
        finish(requestId, url, method, entry, { status: 0, statusText: "", headers: [], error: "Blocked by ReqMon" });
        controller.respondWith(Response.error());
        return;
      }
      let target = url;
      if (urlRule) {
        const next = applyUrlRule(urlRule, url);
        if (next && next !== url) {
          target = next;
          hit(urlRule, `${urlRule.type === "queryParams" ? "query changed" : "redirected"} \u2192 ${next}`);
        }
      }
      const headerRules = matching.filter(({ rule }) => rule.type === "headers").map(({ rule }) => rule);
      const byPriority = [...headerRules].reverse();
      const requestHeaderMods = byPriority.flatMap((rule) => rule.requestHeaders);
      const responseHeaderMods = byPriority.flatMap((rule) => rule.responseHeaders);
      headerRules.forEach((rule) => hit(rule, "headers changed"));
      const bodyRule = canHaveBody(method) ? first("requestBody") : void 0;
      if (target === url && !bodyRule && !responseRule && !responseHeaderMods.length) {
        applyHeaderMods(request.headers, requestHeaderMods);
        return;
      }
      const headers = new Headers(request.headers);
      UNSENDABLE_HEADERS.forEach((name) => headers.delete(name));
      applyHeaderMods(headers, requestHeaderMods);
      const originalBytes = canHaveBody(method) ? await request.clone().arrayBuffer() : void 0;
      let body = originalBytes;
      const usesCode = bodyRule?.bodyType === "code" || responseRule?.bodyType === "code";
      let requestText = usesCode && originalBytes?.byteLength ? new TextDecoder().decode(originalBytes) : entry.requestBody;
      if (bodyRule) {
        const original = requestText;
        const next = bodyRule.bodyType === "static" ? { ok: true, value: bodyRule.body } : await runCode(bodyRule, {
          url,
          method,
          requestHeaders: Object.fromEntries(headers),
          body: original,
          bodyJSON: parseJson(original)
        });
        if (next.ok && next.value !== void 0) {
          const text = typeof next.value === "string" ? next.value : JSON.stringify(next.value);
          body = text;
          requestText = text;
          entry.requestBody = text;
          hit(bodyRule, "request body changed");
        }
      }
      let status;
      let statusText;
      let responseHeaders;
      let responseBody;
      let ruleFailed = false;
      if (responseRule?.serveWithoutRequest) {
        entry.mocked = true;
        let text = responseRule.body;
        if (responseRule.bodyType === "code") {
          const result = await runCode(responseRule, {
            url,
            method,
            requestHeaders: Object.fromEntries(headers),
            requestBody: requestText,
            requestJSON: parseJson(requestText),
            responseHeaders: {}
          });
          if (result.ok) text = serializeBody(result.value);
          else {
            ruleFailed = true;
            text = JSON.stringify({ reqmonError: String(result.error) });
          }
        }
        status = ruleFailed ? 500 : responseRule.status || 200;
        statusText = ruleFailed ? "ReqMon rule error" : responseRule.statusText || STATUS_TEXT[status] || "";
        responseHeaders = new Headers({ "content-type": looksLikeJson(text) ? "application/json" : "text/plain" });
        responseBody = text;
        hit(responseRule, `mocked \u2192 ${status}`);
      } else {
        headers.set(INTERNAL_HEADER, "1");
        let real;
        try {
          real = await realFetch(target, { method, headers, body, redirect: "manual" });
        } catch (error) {
          finish(requestId, url, method, entry, { status: 0, statusText: "", headers: [], error: String(error) });
          controller.respondWith(Response.error());
          return;
        }
        status = real.status;
        statusText = real.statusText;
        responseHeaders = new Headers(real.headers);
        responseHeaders.delete("content-encoding");
        responseHeaders.delete("content-length");
        responseBody = await real.arrayBuffer();
        if (responseRule && responseRule.bodyType === "code") {
          const originalText = new TextDecoder().decode(responseBody);
          const result = await runCode(responseRule, {
            url,
            method,
            requestHeaders: Object.fromEntries(headers),
            requestBody: requestText,
            requestJSON: parseJson(requestText),
            status: real.status,
            responseHeaders: Object.fromEntries(real.headers),
            response: originalText,
            responseJSON: parseJson(originalText)
          });
          if (!result.ok) ruleFailed = true;
          else if (result.value !== void 0) responseBody = serializeBody(result.value);
        } else if (responseRule) {
          responseBody = responseRule.body;
        }
        if (responseRule && !ruleFailed) {
          if (responseRule.status) {
            status = responseRule.status;
            statusText = responseRule.statusText || STATUS_TEXT[status] || "";
          }
          hit(responseRule, `modified \u2192 ${status}`);
        }
      }
      if (responseRule && !ruleFailed) {
        for (const { name, value } of responseRule.headers) if (name.trim()) responseHeaders.set(name.trim(), value);
        if (responseRule.delayMs) await sleep(responseRule.delayMs);
      }
      applyHeaderMods(responseHeaders, responseHeaderMods);
      controller.respondWith(
        new Response(NULL_BODY_STATUSES.has(status) ? null : responseBody, { status, statusText, headers: responseHeaders })
      );
    } catch (error) {
      log(`interception failed, passing request through: ${String(error)}`);
    }
  };
  const onResponse = async ({ request, requestId, response }) => {
    if (internal.delete(requestId)) return;
    const entry = pending.get(requestId);
    if (!entry) return;
    let body = { truncated: false };
    try {
      if (captureBodies()) body = await readCapped(
        response.clone().body,
        response.headers.get("content-type"),
        response.headers.get("content-encoding")
      );
    } catch {
    }
    finish(requestId, request.url, request.method.toUpperCase(), entry, {
      status: response.status,
      statusText: response.statusText,
      headers: headerList(response.headers),
      body: body.text,
      truncated: body.truncated
    });
  };
  return { setRules, onRequest, onResponse, activeRuleIds: () => active.map(({ rule }) => rule.id) };
};

// src/agent/bridge.ts
var EXTENSION_ORIGIN = /^chrome-extension:\/\/[a-p]{32}$/;
var HISTORY_SIZE = 200;
var MAX_EVENT_BYTES = 2e6;
var createBridge = (options) => {
  const { port, stateDir, mode, log } = options;
  const secretFile = join(stateDir, "secret");
  const listenersFile = join(stateDir, "listeners");
  let listening = false;
  const readListeners = () => {
    try {
      listening = Number(readFileSync(listenersFile, "utf8")) > 0;
    } catch {
      listening = false;
    }
  };
  readListeners();
  watchFile(listenersFile, { interval: 500, persistent: false }, readListeners);
  const publishListeners = () => {
    listening = clients.size > 0;
    writeFileSync(listenersFile, String(clients.size), { mode: 384 });
  };
  const clients = /* @__PURE__ */ new Set();
  const history = [];
  const rejected = /* @__PURE__ */ new Set();
  let server;
  let wss;
  let isHub = false;
  let secret = "";
  let stopped = false;
  let retryTimer;
  const isTrusted = (origin) => {
    if (!origin) return false;
    if (options.trustedOrigin) return origin === options.trustedOrigin;
    if (!EXTENSION_ORIGIN.test(origin)) return false;
    try {
      const pinned = JSON.parse(readFileSync(options.trustFile, "utf8")).origin;
      if (pinned) return pinned === origin;
    } catch {
    }
    mkdirSync(dirname(options.trustFile), { recursive: true, mode: 448 });
    writeFileSync(options.trustFile, JSON.stringify({ origin, pinnedAt: (/* @__PURE__ */ new Date()).toISOString() }), { mode: 384 });
    log(`trusting ReqMon extension ${origin} (pinned in ${options.trustFile})`);
    return true;
  };
  const send = (socket, message) => socket.send(JSON.stringify(message));
  const broadcast = (request) => {
    history.push(request);
    if (history.length > HISTORY_SIZE) history.shift();
    for (const client of clients) send(client, { type: "request", request });
  };
  const readBody2 = (req) => new Promise((resolve2, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_EVENT_BYTES) reject(new Error("too large"));
      else chunks.push(chunk);
    });
    req.on("end", () => resolve2(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
  const becomeHub = () => {
    if (stopped || isHub) return;
    const candidate = createServer(async (req, res) => {
      if (req.method === "GET" && req.url === "/health") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ ok: true, protocol: AGENT_PROTOCOL, pid: process.pid, mode }));
        return;
      }
      if (req.method === "POST" && req.url === "/event" && req.headers["x-reqmon-secret"] === secret) {
        try {
          broadcast(JSON.parse(await readBody2(req)));
          res.writeHead(204).end();
        } catch {
          res.writeHead(400).end();
        }
        return;
      }
      res.writeHead(404).end();
    });
    candidate.once("error", (error) => {
      if (error.code !== "EADDRINUSE") log(`agent server error: ${error.message}`);
      retryTimer = setTimeout(becomeHub, 2e3);
      retryTimer.unref();
    });
    candidate.listen(port, "127.0.0.1", () => {
      if (stopped) return candidate.close();
      server = candidate;
      server.unref();
      isHub = true;
      secret = randomBytes(24).toString("hex");
      writeFileSync(secretFile, secret, { mode: 384 });
      publishListeners();
      wss = new import_websocket_server.default({
        server,
        verifyClient: ({ origin }) => {
          const ok2 = isTrusted(origin);
          if (!ok2 && !rejected.has(origin)) {
            rejected.add(origin);
            log(`rejected connection from ${origin || "unknown origin"}${EXTENSION_ORIGIN.test(origin ?? "") ? `; a different ReqMon extension is pinned in ${options.trustFile} (delete it to re-pair)` : ""}`);
          }
          return ok2;
        }
      });
      wss.on("connection", (socket) => {
        clients.add(socket);
        publishListeners();
        send(socket, {
          type: "hello",
          protocol: AGENT_PROTOCOL,
          version: options.version,
          pid: process.pid,
          mode,
          rulesFile: mode === "file" ? options.rulesFile : void 0
        });
        for (const request of history) send(socket, { type: "request", request });
        socket.on("message", (data) => {
          let message;
          try {
            message = JSON.parse(String(data));
          } catch {
            return;
          }
          if (message.type === "ping") send(socket, { type: "pong" });
          if (message.type === "rules") {
            if (mode === "file") {
              send(socket, { type: "notice", message: `Agent uses rules from ${options.rulesFile}; extension rules are ignored.` });
            } else {
              options.onRules({ rules: message.rules, settings: message.settings });
            }
          }
        });
        socket.on("close", () => {
          clients.delete(socket);
          publishListeners();
        });
      });
      log(
        `agent ready on ws://127.0.0.1:${port} \xB7 ${mode === "file" ? `rules from ${options.rulesFile}` : "live rules from the ReqMon extension"}`
      );
    });
  };
  const forwardToHub = async (request) => {
    let hubSecret;
    try {
      hubSecret = readFileSync(secretFile, "utf8");
    } catch {
      return;
    }
    try {
      await options.realFetch(`http://127.0.0.1:${port}/event`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-reqmon-secret": hubSecret, [INTERNAL_HEADER]: "1" },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(2e3)
      });
    } catch {
    }
  };
  becomeHub();
  return {
    publish: (request) => isHub ? broadcast(request) : void forwardToHub(request),
    isHub: () => isHub,
    isListening: () => listening,
    stop: async () => {
      stopped = true;
      unwatchFile(listenersFile, readListeners);
      clearTimeout(retryTimer);
      for (const client of clients) client.terminate();
      wss?.close();
      await new Promise((resolve2) => server ? server.close(() => resolve2()) : resolve2());
    }
  };
};

// node_modules/.pnpm/rettime@0.11.12/node_modules/rettime/build/lens-list.mjs
var LensList = class {
  #list;
  #lens;
  constructor() {
    this.#list = [];
    this.#lens = /* @__PURE__ */ new Map();
  }
  get [Symbol.iterator]() {
    return this.#list[Symbol.iterator].bind(this.#list);
  }
  entries() {
    return this.#lens.entries();
  }
  /**
  * Return an order-sensitive list of values by the given key.
  */
  get(key) {
    return this.#lens.get(key) || [];
  }
  /**
  * Return an order-sensitive list of all values.
  */
  getAll() {
    return this.#list.map(([, value]) => value);
  }
  /**
  * Append a new value to the given key.
  */
  append(key, value) {
    this.#list.push([key, value]);
    this.#openLens(key, (list) => list.push(value));
  }
  /**
  * Prepend a new value to the given key.
  */
  prepend(key, value) {
    this.#list.unshift([key, value]);
    this.#openLens(key, (list) => list.unshift(value));
  }
  /**
  * Delete the value belonging to the given key.
  * Returns `true` if the value was present and removed, `false` otherwise.
  */
  delete(key, value) {
    if (this.size === 0) return false;
    const values = this.#lens.get(key);
    if (!values) return false;
    const index = values.indexOf(value);
    if (index === -1) return false;
    values.splice(index, 1);
    this.#list.splice(this.#list.findIndex((item) => item[0] === key && item[1] === value), 1);
    return true;
  }
  /**
  * Delete all values belogning to the given key.
  */
  deleteAll(key) {
    if (this.size === 0) return;
    this.#list = this.#list.filter((item) => item[0] !== key);
    this.#lens.delete(key);
  }
  get size() {
    return this.#list.length;
  }
  clear() {
    if (this.size === 0) return;
    this.#list.length = 0;
    this.#lens.clear();
  }
  #openLens(key, setter) {
    setter(this.#lens.get(key) || this.#lens.set(key, []).get(key));
  }
};

// node_modules/.pnpm/rettime@0.11.12/node_modules/rettime/build/index.mjs
var kDefaultPrevented = /* @__PURE__ */ Symbol("kDefaultPrevented");
var kPropagationStopped = /* @__PURE__ */ Symbol("kPropagationStopped");
var kImmediatePropagationStopped = /* @__PURE__ */ Symbol("kImmediatePropagationStopped");
var TypedEvent = class extends MessageEvent {
  /**
  * @note Keep a placeholder property with the return type
  * because the type must be set somewhere in order to be
  * correctly associated and inferred from the event.
  */
  #returnType;
  [kDefaultPrevented];
  [kPropagationStopped];
  [kImmediatePropagationStopped];
  constructor(...args) {
    super(args[0], args[1] ?? {});
    this[kDefaultPrevented] = false;
  }
  get defaultPrevented() {
    return this[kDefaultPrevented];
  }
  preventDefault() {
    super.preventDefault();
    this[kDefaultPrevented] = true;
  }
  stopImmediatePropagation() {
    super.stopImmediatePropagation();
    this[kImmediatePropagationStopped] = true;
  }
};
var Emitter = class {
  #listeners;
  #listenerOptions;
  #listenerAbortCleanups;
  #typelessListeners;
  #hookListeners;
  #hookListenerOptions;
  #hookListenerAbortCleanups;
  hooks;
  constructor() {
    this.#listeners = new LensList();
    this.#listenerOptions = /* @__PURE__ */ new WeakMap();
    this.#listenerAbortCleanups = /* @__PURE__ */ new WeakMap();
    this.#typelessListeners = /* @__PURE__ */ new WeakSet();
    this.#hookListeners = new LensList();
    this.#hookListenerOptions = /* @__PURE__ */ new WeakMap();
    this.#hookListenerAbortCleanups = /* @__PURE__ */ new WeakMap();
    this.hooks = {
      on: (hook, callback, options) => {
        if (options?.signal?.aborted) return;
        if (options?.once) {
          const original = callback;
          const wrapper = ((...args) => {
            this.#deleteHookListener(hook, wrapper);
            return original(...args);
          });
          callback = wrapper;
        }
        this.#hookListeners.append(hook, callback);
        if (options) this.#hookListenerOptions.set(callback, options);
        if (options?.signal) {
          const { signal } = options;
          const onAbort = () => {
            this.#deleteHookListener(hook, callback);
          };
          signal.addEventListener("abort", onAbort, { once: true });
          this.#hookListenerAbortCleanups.set(callback, () => {
            signal.removeEventListener("abort", onAbort);
          });
        }
      },
      removeListener: (hook, callback) => {
        this.#deleteHookListener(hook, callback);
      }
    };
  }
  #deleteHookListener(hook, callback) {
    this.#hookListeners.delete(hook, callback);
    const cleanup = this.#hookListenerAbortCleanups.get(callback);
    if (cleanup) {
      cleanup();
      this.#hookListenerAbortCleanups.delete(callback);
    }
  }
  #deleteListener(type, listener) {
    const removed = this.#listeners.delete(type, listener);
    const cleanup = this.#listenerAbortCleanups.get(listener);
    if (cleanup) {
      cleanup();
      this.#listenerAbortCleanups.delete(listener);
    }
    return removed;
  }
  /**
  * Adds a listener for the given event type.
  */
  on(type, listener, options) {
    this.#addListener(type, listener, options);
    return this;
  }
  /**
  * Adds a one-time listener for the given event type.
  */
  once(type, listener, options) {
    return this.on(type, listener, {
      ...options || {},
      once: true
    });
  }
  /**
  * Prepends a listener for the given event type.
  */
  earlyOn(type, listener, options) {
    this.#addListener(type, listener, options, "prepend");
    return this;
  }
  /**
  * Prepends a one-time listener for the given event type.
  */
  earlyOnce(type, listener, options) {
    return this.earlyOn(type, listener, {
      ...options || {},
      once: true
    });
  }
  /**
  * Emits the given typed event.
  *
  * @returns {boolean} Returns `true` if the event had any listeners, `false` otherwise.
  */
  emit(event) {
    if (this.#listeners.size === 0) return false;
    const hasListeners = this.listenerCount(event.type) > 0;
    const proxiedEvent = this.#proxyEvent(event);
    for (const listener of this.#matchListeners(event.type)) {
      if (proxiedEvent.event[kPropagationStopped] != null && proxiedEvent.event[kPropagationStopped] !== this) {
        proxiedEvent.revoke();
        return false;
      }
      if (proxiedEvent.event[kImmediatePropagationStopped]) break;
      this.#callListener(proxiedEvent.event, listener);
    }
    proxiedEvent.revoke();
    return hasListeners;
  }
  /**
  * Emits the given typed event and returns a promise that resolves
  * when all the listeners for that event have settled.
  *
  * @returns {Promise<Array<Emitter.ListenerReturnType>>} A promise that resolves
  * with the return values of all listeners.
  */
  async emitAsPromise(event) {
    if (this.#listeners.size === 0) return [];
    const pendingListeners = [];
    const proxiedEvent = this.#proxyEvent(event);
    for (const listener of this.#matchListeners(event.type)) {
      if (proxiedEvent.event[kPropagationStopped] != null && proxiedEvent.event[kPropagationStopped] !== this) {
        proxiedEvent.revoke();
        return [];
      }
      if (proxiedEvent.event[kImmediatePropagationStopped]) break;
      const returnValue = await Promise.resolve(this.#callListener(proxiedEvent.event, listener));
      if (!this.#isTypelessListener(listener)) pendingListeners.push(returnValue);
    }
    proxiedEvent.revoke();
    return Promise.allSettled(pendingListeners).then((results) => {
      return results.map((result) => result.status === "fulfilled" ? result.value : result.reason);
    });
  }
  /**
  * Emits the given event and returns a generator that yields
  * the result of each listener in the order of their registration.
  * This way, you stop exhausting the listeners once you get the expected value.
  */
  *emitAsGenerator(event) {
    if (this.#listeners.size === 0) return;
    const proxiedEvent = this.#proxyEvent(event);
    for (const listener of this.#matchListeners(event.type)) {
      if (proxiedEvent.event[kPropagationStopped] != null && proxiedEvent.event[kPropagationStopped] !== this) {
        proxiedEvent.revoke();
        return;
      }
      if (proxiedEvent.event[kImmediatePropagationStopped]) break;
      const returnValue = this.#callListener(proxiedEvent.event, listener);
      if (!this.#isTypelessListener(listener)) yield returnValue;
    }
    proxiedEvent.revoke();
  }
  /**
  * Removes a listener for the given event type.
  */
  removeListener(type, listener) {
    const options = this.#listenerOptions.get(listener);
    if (!this.#deleteListener(type, listener)) return;
    for (const hook of this.#hookListeners.get("removeListener").slice()) hook(type, listener, options);
  }
  /**
  * Removes all listeners for the given event type.
  * If no event type is provided, removes all existing listeners.
  */
  removeAllListeners(type) {
    if (type == null) {
      for (const [listenerType, listeners$1] of this.#listeners.entries()) while (listeners$1.length > 0) this.removeListener(listenerType, listeners$1[0]);
      for (const [hookType, hookListener] of [...this.#hookListeners]) if (!this.#hookListenerOptions.get(hookListener)?.persist) this.#deleteHookListener(hookType, hookListener);
      return;
    }
    const listeners = this.listeners(type);
    while (listeners.length > 0) this.removeListener(type, listeners[0]);
  }
  /**
  * Returns the list of listeners for the given event type.
  * If no even type is provided, returns all listeners.
  */
  listeners(type) {
    if (type == null) return this.#listeners.getAll();
    return this.#listeners.get(type);
  }
  /**
  * Returns the number of listeners for the given event type.
  * If no even type is provided, returns the total number of listeners.
  */
  listenerCount(type) {
    if (type == null) return this.#listeners.size;
    return this.listeners(type).length;
  }
  #addListener(type, listener, options, insertMode = "append") {
    if (options?.signal?.aborted) return;
    for (const hook of this.#hookListeners.get("newListener").slice()) hook(type, listener, options);
    if (type === "*") this.#typelessListeners.add(listener);
    if (insertMode === "prepend") this.#listeners.prepend(type, listener);
    else this.#listeners.append(type, listener);
    if (options) {
      this.#listenerOptions.set(listener, options);
      if (options.signal) {
        const { signal } = options;
        const onAbort = () => {
          this.removeListener(type, listener);
        };
        signal.addEventListener("abort", onAbort, { once: true });
        this.#listenerAbortCleanups.set(listener, () => {
          signal.removeEventListener("abort", onAbort);
        });
      }
    }
  }
  #proxyEvent(event) {
    const { stopPropagation } = event;
    event.stopPropagation = () => {
      event[kPropagationStopped] = this;
      stopPropagation.call(event);
    };
    return {
      event,
      revoke() {
        event.stopPropagation = stopPropagation;
      }
    };
  }
  #callListener(event, listener) {
    for (const hook of this.#hookListeners.get("beforeEmit").slice()) if (hook(event) === false) return;
    const returnValue = listener.call(this, event);
    const options = this.#listenerOptions.get(listener);
    if (options?.once) {
      const type = this.#isTypelessListener(listener) ? "*" : event.type;
      if (this.#deleteListener(type, listener)) for (const hook of this.#hookListeners.get("removeListener").slice()) hook(type, listener, options);
    }
    return returnValue;
  }
  /**
  * Return a list of all event listeners relevant for the given event type.
  * This includes the explicit event listeners and also typeless event listeners.
  *
  * @note Snapshot the matching listeners before yielding. Listeners can add or
  * remove other listeners during emission (e.g. `earlyOn` unshifts `#list`),
  * which would otherwise shift the live iterator and re-yield prior entries.
  */
  *#matchListeners(type) {
    const snapshot = [];
    for (const [key, listener] of this.#listeners) if (key === "*" || key === type) snapshot.push(listener);
    yield* snapshot;
  }
  #isTypelessListener(listener) {
    return this.#typelessListeners.has(listener);
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/interceptor-Dn4wuljv.js
var import_debug = __toESM(require_src(), 1);
var Disposable = class {
  constructor() {
    this.subscriptions = [];
  }
  dispose() {
    let subscription;
    while (subscription = this.subscriptions.pop()) subscription();
  }
};
var LOG_TIMESTAMP_REGEXP = /\d{2}:\d{2}:\d{2}\.\d{3}/;
function normalizeNamespace(namespace) {
  return namespace.split(":").map((segment) => {
    return segment.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
  }).filter(Boolean).join(":");
}
function getTimestamp() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(11, 23);
}
async function readBody(message) {
  if (message.body == null) return null;
  try {
    return await message.clone().text();
  } catch {
    return null;
  }
}
function formatHeaders(headers) {
  return Array.from(headers.entries()).map(([name, value]) => {
    return `${name}: ${value}`;
  });
}
async function formatHttpMessage(startLine, message) {
  const lines = [startLine, ...formatHeaders(message.headers)];
  const body = await readBody(message);
  lines.push("", body ?? "");
  return lines.join("\n");
}
async function formatRequest(request) {
  return formatHttpMessage(`${request.method} ${request.url}`, request);
}
async function formatResponse(response) {
  const statusText = response.statusText ? ` ${response.statusText}` : "";
  return formatHttpMessage(`HTTP ${response.status}${statusText}`, response);
}
function formatLogArguments(arguments_) {
  const message = arguments_[0];
  if (typeof message === "string") {
    const messageWithoutDebugTimestamp = message.replace(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z /, "");
    const timestampMatch = messageWithoutDebugTimestamp.match(LOG_TIMESTAMP_REGEXP);
    if (!timestampMatch || timestampMatch.index === void 0) {
      arguments_[0] = messageWithoutDebugTimestamp;
      return;
    }
    const messagePrefix = messageWithoutDebugTimestamp.slice(0, timestampMatch.index).trim();
    const messageBody = messageWithoutDebugTimestamp.slice(timestampMatch.index + timestampMatch[0].length).trimStart();
    arguments_[0] = `${timestampMatch[0]} ${messagePrefix} ${messageBody}`;
  }
}
function useConciseTimestamp(logger3) {
  logger3.log = (...arguments_) => {
    formatLogArguments(arguments_);
    import_debug.default.log(...arguments_);
  };
}
function isVerboseLoggingEnabled() {
  if (typeof process !== "undefined" && process.env.DEBUG_LEVEL === "verbose") return true;
  if (typeof document === "undefined") return false;
  try {
    return globalThis.localStorage?.getItem("debugLevel") === "verbose";
  } catch {
    return false;
  }
}
function createLogger(namespace) {
  const normalizedNamespace = normalizeNamespace(namespace);
  const logger3 = (0, import_debug.default)(`interceptors:${normalizedNamespace}`);
  Reflect.set(logger3, "useColors", true);
  useConciseTimestamp(logger3);
  return {
    info(message, ...positionals) {
      logger3(`${getTimestamp()} ${message}`, ...positionals);
    },
    verbose(message, ...positionals) {
      if (!isVerboseLoggingEnabled()) return;
      logger3(`${getTimestamp()} ${message}`, ...positionals);
    },
    isEnabled(level) {
      return logger3.enabled && (level === "default" || isVerboseLoggingEnabled());
    }
  };
}
var interceptorsRegistry = globalThis.__MSW_INTERCEPTORS_REGISTRY ??= /* @__PURE__ */ new Map();
var Interceptor = class extends Disposable {
  #owners;
  static singleton(InterceptorClass) {
    const symbol = InterceptorClass.symbol;
    const existing = interceptorsRegistry.get(symbol);
    if (existing instanceof InterceptorClass) return existing;
    const newInstance = new InterceptorClass();
    interceptorsRegistry.set(symbol, newInstance);
    return newInstance;
  }
  constructor() {
    super();
    this.on = (type, listener, options) => {
      return this.emitter.on(type, listener, options);
    };
    this.once = (type, listener, options) => {
      return this.emitter.once(type, listener, options);
    };
    this.listeners = (type) => {
      return this.emitter.listeners(type);
    };
    this.listenerCount = (type) => {
      return this.emitter.listenerCount(type);
    };
    this.removeListener = (type, listener) => {
      return this.emitter.removeListener(type, listener);
    };
    this.removeAllListeners = (type) => {
      this.logger.info("removeAllListeners %o", { eventType: type ?? "*" });
      return this.emitter.removeAllListeners(type);
    };
    this.#owners = /* @__PURE__ */ new Set();
    this.readyState = "INACTIVE";
    this.emitter = new Emitter();
    this.logger = createLogger(this.#getLoggerNamespace());
  }
  apply(owner = this) {
    if (this.#owners.has(owner)) return;
    if (this.readyState !== "ACTIVE" && !this.predicate()) return;
    this.#owners.add(owner);
    if (this.readyState === "ACTIVE") return;
    try {
      this.setup();
      this.readyState = "ACTIVE";
      this.logger.info("apply");
    } catch (error) {
      this.dispose(owner);
      throw error;
    }
  }
  dispose(owner = this) {
    if (!this.#owners.delete(owner)) return;
    if (this.#owners.size > 0) return;
    super.dispose();
    this.emitter.removeAllListeners();
    this.readyState = "DISPOSED";
    this.logger.info("disable");
  }
  #getLoggerNamespace() {
    const symbolDescription = this.constructor.symbol?.description;
    if (symbolDescription) return symbolDescription.replace(/-interceptor$/, "");
    return this.constructor.name.replace(/Interceptor$/, "");
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/batch-interceptor-C3czWxt2.js
function addEventBridge(interceptor, type, listener) {
  interceptor.on(type, listener);
}
function removeEventBridge(interceptor, type, listener) {
  interceptor.removeListener(type, listener);
}
var BatchInterceptor = class extends Interceptor {
  #interceptors;
  #eventBridges;
  #forwardedEvents;
  constructor(options) {
    super();
    this.#interceptors = options.interceptors;
    this.#eventBridges = /* @__PURE__ */ new Map();
    this.#forwardedEvents = /* @__PURE__ */ new Map();
    this.emitter.hooks.on("newListener", (type) => {
      this.#ensureEventBridge(type);
    }, { persist: true });
    this.emitter.hooks.on("removeListener", (type) => {
      if (this.emitter.listenerCount(type) === 0) this.#removeEventBridge(type);
    }, { persist: true });
  }
  predicate() {
    for (const interceptor of this.#interceptors) if (interceptor["predicate"]())
      return true;
    return false;
  }
  setup() {
    const interceptors = new Set(this.#interceptors);
    this.#forwardedEvents = /* @__PURE__ */ new Map();
    this.logger.verbose("applying batch %s with %d interceptors", this.constructor.name, interceptors.size);
    this.subscriptions.push(() => {
      this.#removeAllEventBridges();
    });
    for (const interceptor of interceptors) {
      this.logger.verbose('applying "%s" interceptor...', interceptor.constructor.name);
      interceptor.apply(this);
      this.logger.verbose("adding interceptor dispose subscription");
      this.subscriptions.push(() => {
        interceptor.dispose(this);
      });
    }
  }
  #ensureEventBridge(type) {
    if (this.#eventBridges.has(type)) return;
    if (type === "*") {
      this.#ensureWildcardEventBridge();
      return;
    }
    this.#ensureTypedEventBridge(type);
  }
  #ensureTypedEventBridge(type) {
    const interceptors = new Set(this.#interceptors);
    const batchEmitter = this.emitter;
    const forwardEvent = async (event) => {
      if (this.#recordForwardedEvent(event)) {
        this.logger.verbose('skipping duplicate "%s" event', event.type);
        return;
      }
      this.logger.verbose('forwarding "%s" event', event.type);
      await batchEmitter.emitAsPromise(event);
    };
    for (const interceptor of interceptors) addEventBridge(interceptor, type, forwardEvent);
    this.#eventBridges.set(type, () => {
      for (const interceptor of interceptors) removeEventBridge(interceptor, type, forwardEvent);
    });
  }
  #ensureWildcardEventBridge() {
    const interceptors = new Set(this.#interceptors);
    const batchEmitter = this.emitter;
    const forwardEvent = (event) => {
      if (this.#recordForwardedEvent(event)) {
        this.logger.verbose('skipping duplicate "%s" event', event.type);
        return;
      }
      this.logger.verbose('forwarding wildcard "%s" event', event.type);
      batchEmitter.emitAsPromise(event);
    };
    for (const interceptor of interceptors) addEventBridge(interceptor, "*", forwardEvent);
    this.#eventBridges.set("*", () => {
      for (const interceptor of interceptors) removeEventBridge(interceptor, "*", forwardEvent);
    });
  }
  #recordForwardedEvent(event) {
    const forwardedEvents = this.#forwardedEvents.get(event.type);
    if (forwardedEvents?.has(event)) return true;
    if (forwardedEvents) {
      forwardedEvents.add(event);
      return false;
    }
    this.#forwardedEvents.set(event.type, new WeakSet([event]));
    return false;
  }
  #removeEventBridge(type) {
    const disposeEventBridge = this.#eventBridges.get(type);
    if (!disposeEventBridge) return;
    disposeEventBridge();
    this.#eventBridges.delete(type);
  }
  #removeAllEventBridges() {
    for (const disposeEventBridge of this.#eventBridges.values()) disposeEventBridge();
    this.#eventBridges.clear();
  }
};

// node_modules/.pnpm/outvariant@1.4.3/node_modules/outvariant/lib/index.mjs
var POSITIONALS_EXP = /(%?)(%([sdijo]))/g;
function serializePositional(positional, flag) {
  switch (flag) {
    case "s":
      return positional;
    case "d":
    case "i":
      return Number(positional);
    case "j":
      return JSON.stringify(positional);
    case "o": {
      if (typeof positional === "string") {
        return positional;
      }
      const json = JSON.stringify(positional);
      if (json === "{}" || json === "[]" || /^\[object .+?\]$/.test(json)) {
        return positional;
      }
      return json;
    }
  }
}
function format(message, ...positionals) {
  if (positionals.length === 0) {
    return message;
  }
  let positionalIndex = 0;
  let formattedMessage = message.replace(
    POSITIONALS_EXP,
    (match, isEscaped, _, flag) => {
      const positional = positionals[positionalIndex];
      const value = serializePositional(positional, flag);
      if (!isEscaped) {
        positionalIndex++;
        return value;
      }
      return match;
    }
  );
  if (positionalIndex < positionals.length) {
    formattedMessage += ` ${positionals.slice(positionalIndex).join(" ")}`;
  }
  formattedMessage = formattedMessage.replace(/%{2,2}/g, "%");
  return formattedMessage;
}
var STACK_FRAMES_TO_IGNORE = 2;
function cleanErrorStack(error) {
  if (!error.stack) {
    return;
  }
  const nextStack = error.stack.split("\n");
  nextStack.splice(1, STACK_FRAMES_TO_IGNORE);
  error.stack = nextStack.join("\n");
}
var InvariantError = class extends Error {
  constructor(message, ...positionals) {
    super(message);
    this.message = message;
    this.name = "Invariant Violation";
    this.message = format(message, ...positionals);
    cleanErrorStack(this);
  }
};
var invariant = (predicate, message, ...positionals) => {
  if (!predicate) {
    throw new InvariantError(message, ...positionals);
  }
};
invariant.as = (ErrorConstructor, predicate, message, ...positionals) => {
  if (!predicate) {
    const formatMessage = positionals.length === 0 ? message : format(message, ...positionals);
    let error;
    try {
      error = Reflect.construct(ErrorConstructor, [
        formatMessage
      ]);
    } catch (err) {
      error = ErrorConstructor(formatMessage);
    }
    throw error;
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/fetch-utils-B_Cm7PS8.js
var InterceptorError = class InterceptorError2 extends Error {
  constructor(message) {
    super(message);
    this.name = "InterceptorError";
    Object.setPrototypeOf(this, InterceptorError2.prototype);
  }
};
var RequestController = class RequestController2 {
  static {
    this.PENDING = 0;
  }
  static {
    this.PASSTHROUGH = 1;
  }
  static {
    this.RESPONSE = 2;
  }
  static {
    this.ERROR = 3;
  }
  #handled;
  constructor(request, source, options) {
    this.request = request;
    this.source = source;
    this.options = options;
    this.readyState = RequestController2.PENDING;
    this.#handled = Promise.withResolvers();
    this.handled = this.#handled.promise;
  }
  /**
  * Perform this request as-is.
  */
  async passthrough() {
    invariant.as(InterceptorError, this.readyState === RequestController2.PENDING, 'Failed to passthrough the "%s %s" request: the request has already been handled', this.request.method, this.request.url);
    this.readyState = RequestController2.PASSTHROUGH;
    if (this.options) this.options.logger.info("[%s] passthrough", this.options.requestId);
    await this.source.passthrough();
    this.#handled.resolve();
  }
  /**
  * Respond to this request with the given `Response` instance.
  *
  * @example
  * controller.respondWith(new Response())
  * controller.respondWith(Response.json({ id }))
  * controller.respondWith(Response.error())
  */
  respondWith(response) {
    invariant.as(InterceptorError, this.readyState === RequestController2.PENDING, 'Failed to respond to the "%s %s" request with "%d %s": the request has already been handled (%d)', this.request.method, this.request.url, response.status, response.statusText || "OK", this.readyState);
    this.readyState = RequestController2.RESPONSE;
    if (this.options?.logger.isEnabled("default")) {
      const { logger: logger3, requestId } = this.options;
      formatResponse(response).then((message) => {
        logger3.info("[%s] mocked %s", requestId, message);
      });
    }
    this.#handled.resolve();
    this.source.respondWith(response);
  }
  /**
  * Error this request with the given reason.
  *
  * @example
  * controller.errorWith()
  * controller.errorWith(new Error('Oops!'))
  * controller.errorWith({ message: 'Oops!'})
  */
  errorWith(reason) {
    invariant.as(InterceptorError, this.readyState === RequestController2.PENDING, 'Failed to error the "%s %s" request with "%s": the request has already been handled (%d)', this.request.method, this.request.url, reason?.toString(), this.readyState);
    this.readyState = RequestController2.ERROR;
    if (this.options) this.options.logger.info("[%s] error %o", this.options.requestId, reason);
    this.source.errorWith(reason);
    this.#handled.resolve();
  }
};
var kRawHeaders = /* @__PURE__ */ Symbol("kRawHeaders");
var kRestorePatches = /* @__PURE__ */ Symbol("kRestorePatches");
function recordRawHeader(headers, args, behavior) {
  ensureRawHeadersSymbol(headers, []);
  const rawHeaders = Reflect.get(headers, kRawHeaders);
  if (behavior === "set") {
    for (let index = rawHeaders.length - 1; index >= 0; index--) if (rawHeaders[index][0].toLowerCase() === args[0].toLowerCase()) rawHeaders.splice(index, 1);
  }
  rawHeaders.push(args);
}
function ensureRawHeadersSymbol(headers, rawHeaders) {
  if (Reflect.has(headers, kRawHeaders)) return;
  defineRawHeadersSymbol(headers, rawHeaders);
}
function defineRawHeadersSymbol(headers, rawHeaders) {
  Object.defineProperty(headers, kRawHeaders, {
    value: rawHeaders,
    enumerable: false,
    configurable: true
  });
}
function recordRawFetchHeaders() {
  if (Reflect.get(Headers, kRestorePatches)) return Reflect.get(Headers, kRestorePatches);
  const { Headers: OriginalHeaders, Request: OriginalRequest, Response: OriginalResponse } = globalThis;
  const { set, append, delete: headersDeleteMethod } = Headers.prototype;
  Object.defineProperty(Headers, kRestorePatches, {
    value: () => {
      Headers.prototype.set = set;
      Headers.prototype.append = append;
      Headers.prototype.delete = headersDeleteMethod;
      globalThis.Headers = OriginalHeaders;
      globalThis.Request = OriginalRequest;
      globalThis.Response = OriginalResponse;
      Object.setPrototypeOf(FetchRequest, OriginalRequest);
      Object.setPrototypeOf(FetchRequest.prototype, OriginalRequest.prototype);
      Object.setPrototypeOf(FetchResponse, OriginalResponse);
      Object.setPrototypeOf(FetchResponse.prototype, OriginalResponse.prototype);
      Reflect.deleteProperty(Headers, kRestorePatches);
    },
    enumerable: false,
    /**
    * @note Mark this property as configurable
    * so we can delete it using `Reflect.delete` during cleanup.
    */
    configurable: true
  });
  Object.defineProperty(globalThis, "Headers", {
    enumerable: true,
    writable: true,
    value: new Proxy(Headers, { construct(target, args, newTarget) {
      const headersInit = args[0] || [];
      if (headersInit instanceof Headers && headersInit[Symbol.iterator] === target.prototype[Symbol.iterator] && Reflect.has(headersInit, kRawHeaders)) {
        const sanitizedHeaders = Reflect.get(headersInit, kRawHeaders).map((tuple) => [tuple[0], tuple[1]]);
        const headers2 = Reflect.construct(target, [sanitizedHeaders], newTarget);
        ensureRawHeadersSymbol(headers2, [...sanitizedHeaders]);
        return headers2;
      }
      const headers = Reflect.construct(target, args, newTarget);
      if (!Reflect.has(headers, kRawHeaders)) ensureRawHeadersSymbol(headers, Array.isArray(headersInit) ? headersInit : headersInit instanceof Headers ? Array.from(headersInit) : Object.entries(headersInit));
      return headers;
    } })
  });
  Headers.prototype.set = new Proxy(Headers.prototype.set, { apply(target, thisArg, args) {
    recordRawHeader(thisArg, [args[0], args[1]], "set");
    return Reflect.apply(target, thisArg, args);
  } });
  Headers.prototype.append = new Proxy(Headers.prototype.append, { apply(target, thisArg, args) {
    recordRawHeader(thisArg, [args[0], args[1]], "append");
    return Reflect.apply(target, thisArg, args);
  } });
  Headers.prototype.delete = new Proxy(Headers.prototype.delete, { apply(target, thisArg, args) {
    const rawHeaders = Reflect.get(thisArg, kRawHeaders);
    if (rawHeaders) {
      for (let index = rawHeaders.length - 1; index >= 0; index--) if (rawHeaders[index][0].toLowerCase() === args[0].toLowerCase()) rawHeaders.splice(index, 1);
    }
    return Reflect.apply(target, thisArg, args);
  } });
  Object.defineProperty(globalThis, "Request", {
    enumerable: true,
    writable: true,
    value: new Proxy(Request, { construct(target, args, newTarget) {
      const request = Reflect.construct(target, args, newTarget);
      const inferredRawHeaders = [];
      if (typeof args[0] === "object" && args[0].headers != null) inferredRawHeaders.push(...inferRawHeaders(args[0].headers));
      if (typeof args[1] === "object" && args[1].headers != null) inferredRawHeaders.push(...inferRawHeaders(args[1].headers));
      if (inferredRawHeaders.length > 0) ensureRawHeadersSymbol(request.headers, inferredRawHeaders);
      return request;
    } })
  });
  Object.defineProperty(globalThis, "Response", {
    enumerable: true,
    writable: true,
    value: new Proxy(Response, { construct(target, args, newTarget) {
      const response = Reflect.construct(target, args, newTarget);
      if (typeof args[1] === "object" && args[1].headers != null) ensureRawHeadersSymbol(response.headers, inferRawHeaders(args[1].headers));
      return response;
    } })
  });
  Object.setPrototypeOf(FetchRequest, globalThis.Request);
  Object.setPrototypeOf(FetchRequest.prototype, globalThis.Request.prototype);
  Object.setPrototypeOf(FetchResponse, globalThis.Response);
  Object.setPrototypeOf(FetchResponse.prototype, globalThis.Response.prototype);
  return restoreHeadersPrototype;
}
function restoreHeadersPrototype() {
  if (!Reflect.get(Headers, kRestorePatches)) return;
  Reflect.get(Headers, kRestorePatches)();
}
function getRawFetchHeaders(headers) {
  if (!Reflect.has(headers, kRawHeaders)) return Array.from(headers.entries());
  const rawHeaders = Reflect.get(headers, kRawHeaders);
  return rawHeaders.length > 0 ? rawHeaders : Array.from(headers.entries());
}
function inferRawHeaders(headers) {
  if (headers instanceof Headers) return Reflect.get(headers, kRawHeaders) || [];
  return Reflect.get(new Headers(headers), kRawHeaders);
}
function copyRawHeaders(source, destination) {
  const rawHeaders = [...getRawFetchHeaders(source)];
  if (rawHeaders.length === 0) return;
  for (const [name, value] of destination) if (rawHeaders.every((header) => header[0].toLowerCase() !== name.toLowerCase())) rawHeaders.push([name, value]);
  defineRawHeadersSymbol(destination, rawHeaders);
}
function getValueBySymbol(symbolName, source) {
  const symbol = Object.getOwnPropertySymbols(source).find((symbol2) => {
    return symbol2.description === symbolName;
  });
  if (symbol) return Reflect.get(source, symbol);
}
function isObject(value, loose = false) {
  return loose ? Object.prototype.toString.call(value).startsWith("[object ") : Object.prototype.toString.call(value) === "[object Object]";
}
function isPropertyAccessible(obj, key) {
  try {
    obj[key];
    return true;
  } catch {
    return false;
  }
}
function createServerErrorResponse(body) {
  return new Response(JSON.stringify(body instanceof Error ? {
    name: body.name,
    message: body.message,
    stack: body.stack
  } : body), {
    status: 500,
    statusText: "Unhandled Exception",
    headers: { "Content-Type": "application/json" }
  });
}
var kErrorResponse = /* @__PURE__ */ Symbol("kErrorResponse");
function getErrorResponse(error) {
  if (error instanceof Error && kErrorResponse in error && isResponseError(error[kErrorResponse])) return error[kErrorResponse];
}
function isResponseError(response) {
  return response != null && response instanceof Response && isPropertyAccessible(response, "type") && response.type === "error";
}
function isResponseLike(value) {
  return isObject(value, true) && isPropertyAccessible(value, "status") && isPropertyAccessible(value, "statusText") && isPropertyAccessible(value, "bodyUsed");
}
var FetchRequest = class FetchRequest2 extends Request {
  static #resolveProperty(input, init = {}, key) {
    return init[key] ?? (input instanceof Request ? input[key] : void 0);
  }
  /**
  * Check if the given request method is configurable.
  * @see https://fetch.spec.whatwg.org/#methods
  */
  static isConfigurableMethod(method) {
    return method !== "CONNECT" && method !== "TRACE" && method !== "TRACK";
  }
  static isMethodWithBody(method) {
    return method !== "HEAD" && method !== "GET" && FetchRequest2.isConfigurableMethod(method);
  }
  /**
  * Check if the given request `mode` is configurable.
  * @see https://fetch.spec.whatwg.org/#concept-request-mode
  */
  static isConfigurableMode(mode) {
    return mode !== "navigate" && mode !== "websocket" && mode !== "webtransport";
  }
  constructor(input, init) {
    const method = FetchRequest2.#resolveProperty(input, init, "method") || "GET";
    const safeMethod = FetchRequest2.isConfigurableMethod(method) ? method : "GET";
    const hasExplicitBody = init != null && "body" in init;
    const bodyInit = !FetchRequest2.isMethodWithBody(method) ? { body: void 0 } : hasExplicitBody ? { body: init.body } : {};
    const mode = FetchRequest2.#resolveProperty(input, init, "mode") ?? void 0;
    const safeMode = FetchRequest2.isConfigurableMode(mode) ? mode : void 0;
    super(input, {
      ...init || {},
      method: safeMethod,
      mode: safeMode,
      duplex: init?.duplex ?? (FetchRequest2.isMethodWithBody(method) ? "half" : void 0),
      ...bodyInit
    });
    if (method !== safeMethod) this.#setInternalProperty("method", method);
    if (method === "CONNECT") {
      const url = new URL(input instanceof Request ? input.url : input);
      let authority;
      if (url.protocol === "localhost:") authority = url.href;
      else authority = url.pathname.replace(/^\/+/, "");
      Object.defineProperty(this, "url", {
        get: () => authority,
        enumerable: true,
        configurable: true
      });
    }
    if (mode != null && mode !== safeMode) this.#setInternalProperty("mode", mode);
  }
  #setInternalProperty(key, value) {
    const internalState = getValueBySymbol("state", this);
    if (internalState) Reflect.set(internalState, key, value);
    else Object.defineProperty(this, key, {
      value,
      enumerable: true,
      configurable: true,
      writable: false
    });
  }
};
var kStatus = /* @__PURE__ */ Symbol("kStatus");
var kUrl = /* @__PURE__ */ Symbol("kUrl");
var FetchResponse = class FetchResponse2 extends Response {
  static from(response, init) {
    if (response instanceof FetchResponse2) return response;
    if (isResponseError(response)) return response;
    const fetchResponse = new FetchResponse2(response.body, {
      url: init?.url ?? response.url,
      status: init?.status || response.status,
      statusText: init?.statusText ?? response.statusText,
      headers: init?.headers ?? response.headers
    });
    copyRawHeaders(response.headers, fetchResponse.headers);
    return fetchResponse;
  }
  static {
    this.STATUS_CODES_WITHOUT_BODY = [
      101,
      103,
      204,
      205,
      304
    ];
  }
  static {
    this.STATUS_CODES_WITH_REDIRECT = [
      301,
      302,
      303,
      307,
      308
    ];
  }
  static isConfigurableStatusCode(status) {
    return status >= 200 && status <= 599;
  }
  static isRedirectResponse(status) {
    return FetchResponse2.STATUS_CODES_WITH_REDIRECT.includes(status);
  }
  /**
  * Returns a boolean indicating whether the given response status
  * code represents a response that can have a body.
  */
  static isResponseWithBody(status) {
    return !FetchResponse2.STATUS_CODES_WITHOUT_BODY.includes(status);
  }
  static setStatus(status, response) {
    const internalState = getValueBySymbol("state", response);
    if (internalState) internalState.status = status;
    else Object.defineProperty(response, "status", {
      value: status,
      enumerable: true,
      configurable: true,
      writable: false
    });
    Object.defineProperty(response, kStatus, {
      value: status,
      enumerable: false
    });
  }
  static setUrl(url, response) {
    if (!url || url === "about:" || !URL.canParse(url)) return;
    const state = getValueBySymbol("state", response);
    if (state) state.urlList.push(new URL(url));
    else {
      Object.defineProperty(response, "url", {
        value: url,
        enumerable: true,
        configurable: true,
        writable: false
      });
      if (!(response instanceof FetchResponse2)) {
        const originalClone = response.clone;
        Object.defineProperty(response, "clone", {
          value: function clone() {
            const clonedResponse = originalClone.call(this);
            FetchResponse2.setUrl(url, clonedResponse);
            return clonedResponse;
          },
          enumerable: false,
          configurable: true,
          writable: true
        });
      }
    }
    Object.defineProperty(response, kUrl, {
      value: url,
      enumerable: false
    });
  }
  /**
  * Parses the given raw HTTP headers into a Fetch API `Headers` instance.
  */
  static parseRawHeaders(rawHeaders) {
    const headers = new Headers();
    for (let line = 0; line < rawHeaders.length; line += 2) headers.append(rawHeaders[line], rawHeaders[line + 1]);
    return headers;
  }
  /**
  * Safely clones the given `Response`.
  * Coerces response clone exceptions into 500 mocked responses.
  * Handy in the environments that introduce arbitrary response
  * cloning restrictions, like "101 Switching Protocols" cloning
  * in "miniflare".
  */
  static clone(response) {
    try {
      return response.clone();
    } catch (error) {
      return Response.json(error instanceof Error ? {
        name: error.name,
        message: error.message,
        stack: error.stack
      } : {}, {
        status: 500,
        statusText: "Unclonable Response"
      });
    }
  }
  #status;
  #url;
  constructor(body, init = {}) {
    const status = init.status ?? 200;
    const safeStatus = FetchResponse2.isConfigurableStatusCode(status) ? status : 200;
    const finalBody = FetchResponse2.isResponseWithBody(status) ? body : null;
    super(finalBody, {
      status: safeStatus,
      statusText: init.statusText,
      headers: init.headers
    });
    if (status !== safeStatus) FetchResponse2.setStatus(status, this);
    FetchResponse2.setUrl(init.url, this);
  }
  clone() {
    const clonedResponse = super.clone();
    const customStatus = Reflect.get(this, kStatus);
    if (customStatus) FetchResponse2.setStatus(customStatus, clonedResponse);
    const customUrl = Reflect.get(this, kUrl);
    if (customUrl) FetchResponse2.setUrl(customUrl, clonedResponse);
    return clonedResponse;
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/create-request-id-DHo-fRTV.js
function createRequestId() {
  return Math.random().toString(16).slice(2);
}

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/buffer-utils-B4FUq-l2.js
var encoder = new TextEncoder();
function toBuffer(data, encoding) {
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof Uint8Array) return Buffer.from(data.buffer);
  return Buffer.from(data, encoding);
}

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/patches-registry-DxR5TEc-.js
var PatchesRegistry = class {
  #replacements = /* @__PURE__ */ new Map();
  applyPatch(owner, key, getNextValue) {
    const ownerReplacements = this.#replacements.get(owner);
    invariant(!ownerReplacements?.has(key), `Failed to replace a global value at "${String(key)}": already replaced.`);
    const match = getDeepPropertyDescriptor(owner, key);
    if (typeof match === "undefined") {
      console.warn(`Failed to replace a global value at "${String(key)}": not a global value.`);
      return () => {
      };
    }
    if (match.descriptor.configurable) Object.defineProperty(owner, key, {
      value: getNextValue(owner[key]),
      enumerable: true,
      configurable: true
    });
    else if (match.descriptor.writable) owner[key] = getNextValue(owner[key]);
    else throw new Error(`Failed to patch a non-configurable non-writable property "${key.toString()}"`);
    const restorePatch = () => {
      const currentReplacements = this.#replacements.get(owner);
      if (!currentReplacements?.has(key)) return;
      if (match.owner === owner)
        Object.defineProperty(match.owner, key, match.descriptor);
      else
        Reflect.deleteProperty(owner, key);
      currentReplacements.delete(key);
      if (currentReplacements.size === 0) this.#replacements.delete(owner);
    };
    if (ownerReplacements) ownerReplacements.set(key, restorePatch);
    else this.#replacements.set(owner, /* @__PURE__ */ new Map([[key, restorePatch]]));
    return restorePatch;
  }
  restoreAllPatches() {
    const errors = [];
    for (const [, ownerReplacements] of this.#replacements) for (const [, restorePatch] of ownerReplacements) try {
      restorePatch();
    } catch (error) {
      if (error instanceof Error) errors.push(error);
      else throw error;
    }
    if (errors.length > 0) throw new AggregateError(errors, "FOO!");
  }
};
var patchesRegistry = new PatchesRegistry();
function getDeepPropertyDescriptor(owner, key) {
  let currentOwner = owner;
  let descriptor;
  while (currentOwner) {
    descriptor = Object.getOwnPropertyDescriptor(currentOwner, key);
    if (descriptor) return {
      owner: currentOwner,
      descriptor
    };
    currentOwner = Object.getPrototypeOf(currentOwner);
  }
}

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/net-DVpeVIZn.js
import http from "node:http";
import { AsyncLocalStorage } from "node:async_hooks";
import net from "node:net";
import tls from "node:tls";
function normalizeNetConnectArgs(args) {
  if (args.length === 0) return [{ path: "" }, null];
  const callback = typeof args[1] === "function" ? args[1] : args[2] || null;
  if (typeof args[0] === "string") return [{ path: args[0] }, callback];
  if (typeof args[0] === "number") return [{
    port: args[0],
    path: "",
    /**
    * @note The host is optional in the "(port[, host][, callback])"
    * signatures and defaults to "localhost" in Node.js.
    */
    host: typeof args[1] === "string" ? args[1] : void 0
  }, callback];
  if (typeof args[0] === "object") {
    if ("port" in args[0]) return [{
      path: "",
      port: Reflect.get(args[0], "port"),
      host: Reflect.get(args[0], "host"),
      auth: Reflect.get(args[0], "auth"),
      family: Reflect.get(args[0], "family"),
      hints: Reflect.get(args[0], "hints"),
      session: Reflect.get(args[0], "session"),
      localAddress: Reflect.get(args[0], "localAddress"),
      localPort: Reflect.get(args[0], "localPort"),
      timeout: Reflect.get(args[0], "timeout"),
      lookup: Reflect.get(args[0], "lookup"),
      allowHalfOpen: Reflect.get(args[0], "allowHalfOpen"),
      noDelay: Reflect.get(args[0], "noDelay"),
      keepAlive: Reflect.get(args[0], "keepAlive"),
      keepAliveInitialDelay: Reflect.get(args[0], "keepAliveInitialDelay"),
      autoSelectFamily: Reflect.get(args[0], "autoSelectFamily"),
      autoSelectFamilyAttemptTimeout: Reflect.get(args[0], "autoSelectFamilyAttemptTimeout")
    }, callback];
    return [{
      path: args[0].path || "",
      family: Reflect.get(args[0], "family"),
      session: Reflect.get(args[0], "session"),
      auth: Reflect.get(args[0], "auth"),
      timeout: Reflect.get(args[0], "timeout"),
      allowHalfOpen: Reflect.get(args[0], "allowHalfOpen")
    }, callback];
  }
  throw new Error(`Invalid arguments passed to net.connect: ${args}`);
}
function writePendingData(socket, data, encoding, callback) {
  if (Array.isArray(data)) {
    for (let index = 0; index < data.length; index++) {
      const entry = data[index];
      if (index === data.length - 1) socket.write(entry.chunk, entry.encoding, callback);
      else socket.write(entry.chunk, entry.encoding);
    }
    return;
  }
  socket.write(data, encoding, callback);
}
function unwrapPendingData(data, callback) {
  if (Array.isArray(data)) for (const entry of data) callback(entry.chunk, entry.encoding, entry.callback);
  else callback(data);
}
function getTlsConnectOptions(socket) {
  const kConnectOptions = Object.getOwnPropertySymbols(socket).find((symbol) => {
    return symbol.description === "connect-options";
  });
  if (kConnectOptions == null) return;
  return Reflect.get(socket, kConnectOptions);
}
function getAddressInfoByConnectionOptions(options) {
  if (options == null) return {};
  const isIPv6 = options.family === 6 || net.isIPv6(options.host || "");
  return {
    address: isIPv6 ? "::1" : "127.0.0.1",
    /**
    * @note Coerce the port to a number. Connection options may
    * describe it as a string (e.g. when created from a URL), while
    * the address info always reports a numeric port.
    */
    port: Number(options.port) || (options.protocol === "https:" ? 443 : 80),
    family: isIPv6 ? "IPv6" : "IPv4"
  };
}
function getLocalAddressInfoByConnectionOptions(options) {
  if (options == null) return {};
  const isIPv6 = options.family === 6 || net.isIPv6(options.host || "");
  return {
    address: options.localAddress || (isIPv6 ? "::1" : "127.0.0.1"),
    port: options.localPort || getEphemeralPort(),
    family: isIPv6 ? "IPv6" : "IPv4"
  };
}
function getEphemeralPort() {
  return 49152 + Math.floor(Math.random() * 16384);
}
var kListenerWrap = /* @__PURE__ */ Symbol("kListenerWrap");
var kRawSocket = /* @__PURE__ */ Symbol("kRawSocket");
var kPatched = /* @__PURE__ */ Symbol("kPatched");
var logger$1 = createLogger("socket");
function toServerSocket(socket) {
  const pendingWrites = [];
  let pendingEnd;
  let isBackpressured = false;
  let isFlushScheduled = false;
  const flushPendingWrites = () => {
    if (socket.connecting) {
      isBackpressured = true;
      if (!isFlushScheduled) {
        isFlushScheduled = true;
        socket.once("ready", () => {
          isFlushScheduled = false;
          flushPendingWrites();
        });
      }
      return false;
    }
    while (pendingWrites.length > 0) {
      const nextWrite = pendingWrites.shift();
      socket._unrefTimer();
      const canPushMore = socket.push(toBuffer(nextWrite.chunk, nextWrite.encoding), nextWrite.encoding);
      nextWrite.callback?.();
      if (!canPushMore) {
        isBackpressured = true;
        return false;
      }
    }
    const wasBackpressured = isBackpressured;
    isBackpressured = false;
    if (pendingEnd) {
      const finalEnd = pendingEnd;
      pendingEnd = void 0;
      if (finalEnd.chunk != null) socket.push(toBuffer(finalEnd.chunk, finalEnd.encoding), finalEnd.encoding);
      socket.push(null);
      finalEnd.callback?.();
    }
    if (wasBackpressured) socket.emit("internal:drain");
    return true;
  };
  const realRead = socket._read.bind(socket);
  socket._read = (size) => {
    realRead(size);
    if (pendingWrites.length > 0 || pendingEnd != null || isBackpressured) flushPendingWrites();
  };
  return new Proxy(socket, { get: (target, property, receiver) => {
    const getRealValue = () => {
      return Reflect.get(target, property, receiver);
    };
    if (property === "on" || property === "addListener" || property === "once" || property === "prependListener" || property === "prependOnceListener") {
      const realAddListener = getRealValue();
      return (event, listener) => {
        if (event === "data") {
          const listenerWrap = (chunk, encoding) => {
            listener(toBuffer(chunk, encoding));
          };
          Object.defineProperty(listener, kListenerWrap, {
            enumerable: false,
            writable: true,
            value: listenerWrap
          });
          Reflect.apply(realAddListener, target, ["internal:write", listenerWrap]);
          return target;
        }
        if (event === "drain") {
          Reflect.apply(realAddListener, target, ["internal:drain", listener]);
          return target;
        }
        return realAddListener.call(target, event, listener);
      };
    }
    if (property === "off" || property === "removeListener") {
      const realRemoveListener = getRealValue();
      return (event, listener) => {
        if (event === "data") {
          const listenerWrap = listener[kListenerWrap];
          if (listenerWrap) return realRemoveListener.call(target, "internal:write", listenerWrap);
        }
        if (event === "drain") return realRemoveListener.call(target, "internal:drain", listener);
        return realRemoveListener.call(target, event, listener);
      };
    }
    if (property === "write") return ((chunk, encoding, callback) => {
      if (typeof encoding === "function") {
        callback = encoding;
        encoding = void 0;
      }
      pendingWrites.push({
        chunk,
        encoding,
        callback
      });
      if (isBackpressured) return false;
      return flushPendingWrites();
    });
    if (property === "end") return ((...args) => {
      const callback = args[args.length - 1];
      pendingEnd = {
        chunk: typeof args[0] === "function" ? void 0 : args[0],
        encoding: typeof args[1] === "string" ? args[1] : void 0,
        callback: typeof callback === "function" ? callback : void 0
      };
      flushPendingWrites();
      return target;
    });
    return getRealValue();
  } });
}
var SocketController = class SocketController2 {
  static {
    this.PENDING = 0;
  }
  static {
    this.CLAIMED = 1;
  }
  static {
    this.PASSTHROUGH = 2;
  }
  constructor(socket) {
    this[kRawSocket] = socket;
    socket[kPatched] = true;
    this.readyState = SocketController2.PENDING;
  }
  /**
  * Claim this socket. Once claimed, the connection attempt succeeds
  * regardless of the requested host and the interceptor becomes the
  * mocked server for this connection.
  */
  claim() {
    invariant(this.readyState === SocketController2.PENDING, "Failed to claim a socket connection: already handled (%s)", this.readyState);
    this.readyState = SocketController2.CLAIMED;
  }
  /**
  * Establish this socket connection as-is.
  */
  passthrough() {
    invariant(this.readyState === SocketController2.PENDING, "Failed to passthrough a socket connection: already handled (%s)", this.readyState);
    this.readyState = SocketController2.PASSTHROUGH;
  }
};
var TcpSocketController = class extends SocketController {
  #removePassthroughSocketListeners;
  #connectionOptions;
  #retargetedConnectionOptions;
  #realWriteGeneric;
  #passthroughSocket = null;
  #bufferedWrites = [];
  #readsCorked = false;
  #corkedReads = [];
  #realHandleSwapped = false;
  #resetScheduled = false;
  #clientCloseEmitted = false;
  #clientEndPushed = false;
  #connectEmulated = false;
  constructor(socket, createConnection, connectionOptions) {
    super(socket);
    this.socket = socket;
    this.createConnection = createConnection;
    this.#connectionOptions = connectionOptions;
    this.socket._read = () => {
      this.#passthroughSocket?.resume();
    };
    this.#realWriteGeneric = this.socket._writeGeneric;
    this.#bufferedWrites = [];
    this.socket._writeGeneric = (...args) => {
      this.#handleWrite(args);
    };
    this.socket.connect = new Proxy(this.socket.connect, { apply: (target, thisArg, args) => {
      logger$1.verbose("socket.connect() %o", args);
      this.#connectionOptions = args[0];
      if (args[0] != null && typeof args[0] === "object" && (args[0].localAddress != null || args[0].localPort != null)) args[0] = {
        ...args[0],
        localAddress: void 0,
        localPort: void 0
      };
      return Reflect.apply(target, thisArg, args);
    } });
    socket.on("free", () => {
      logger$1.verbose("client socket freed!");
      this.reset();
    }).on("close", () => {
      logger$1.verbose("client socket closed!");
      this.#clientCloseEmitted = true;
      this.#passthroughSocket?.destroy();
      this.#passthroughSocket = null;
      this.#bufferedWrites = [];
      this.#readsCorked = false;
      this.#corkedReads = [];
    });
    this.serverSocket = toServerSocket(this.socket);
    this.pendingConnection = Promise.withResolvers();
    this.#reset();
  }
  /**
  * Reset this controller to the pending state so the next exchange
  * on this socket can be handled anew. This is meant for kept-alive
  * sockets that are reused for multiple exchanges by clients that
  * don't emit the "free" event on the socket (e.g. Undici).
  */
  reset() {
    if (this.readyState === SocketController.PENDING) return;
    this.#reset();
  }
  /**
  * Retarget this connection: the exchanges that follow belong to the
  * given target (e.g. the authority of an established "CONNECT"
  * tunnel) and are handled anew. An unclaimed exchange then passes
  * through to that target instead of the originally dialed one, and
  * a claimed exchange reports it as the peer.
  */
  retarget(connectionOptions) {
    this.#retargetedConnectionOptions = connectionOptions;
    this.#connectionOptions = connectionOptions;
    if (this.readyState !== SocketController.PASSTHROUGH && this.#passthroughSocket) {
      this.#removePassthroughSocketListeners?.();
      this.#passthroughSocket.destroy();
      this.#passthroughSocket = null;
      this.#realHandleSwapped = false;
    }
    this.reset();
  }
  /**
  * The options of the connection this socket currently represents
  * (the retargeted ones once retargeted, see `retarget()`).
  */
  get connectionOptions() {
    return this.#connectionOptions;
  }
  /**
  * Create the transport for a protocol layered over this socket
  * (e.g. "tls.connect({ socket })"). A connection passed through to
  * its target carries the layered protocol as-is (e.g. a tunnel
  * established by a real proxy). Otherwise, the target is dialed
  * directly: no real connection to it exists (e.g. a tunnel this
  * interceptor established).
  */
  createTransport() {
    if (this.#passthroughSocket && !this.#passthroughSocket.destroyed) return this.#passthroughSocket;
    invariant(this.#connectionOptions, "Failed to create a transport for a layered protocol: the socket has no connection options");
    return this.#createDirectConnection(this.#connectionOptions);
  }
  /**
  * Schedule a reset of this controller to happen right before the
  * next client write. The consumer signals the boundary of the
  * current exchange (e.g. an HTTP message boundary) the moment it is
  * parsed — mid-delivery of the exchange's final chunk — when an
  * immediate reset would discard that chunk. Deferring the reset to
  * the next write lets the current exchange settle as-is while the
  * next exchange's first write already buffers for a new verdict
  * (instead of following the previous one, e.g. leaking to the
  * passthrough connection).
  */
  scheduleReset() {
    this.#resetScheduled = true;
  }
  #reset() {
    logger$1.verbose("resetting the socket...");
    this.#resetScheduled = false;
    this.readyState = SocketController.PENDING;
    this.pendingConnection = Promise.withResolvers();
    this.#bufferedWrites = [];
    this.#connectEmulated = false;
    this.socket._pendingData = null;
    this.socket._pendingEncoding = "";
    const wrapHandle = (handle) => {
      this.pendingConnection.promise.then(() => {
        logger$1.verbose("connection request resolved!", this.readyState);
        process.nextTick(() => {
          this.emulateConnectIfIdle();
        });
      });
      if (handle.setTypeOfService) handle.setTypeOfService = void 0;
      handle.connect = handle.connect6 = (request) => {
        logger$1.verbose("handle.connect()");
        this.pendingConnection.resolve([request, handle]);
      };
      logger$1.verbose("socket handle wrapped! waiting for connection request...");
    };
    if (this.socket._handle) wrapHandle(this.socket._handle);
    else this.socket.prependOnceListener("connectionAttempt", () => {
      wrapHandle(this.socket._handle);
    });
  }
  /**
  * Handle a write performed on the client socket. Installed once as
  * "_writeGeneric", this is the single write path for every controller
  * state, dispatching on "readyState".
  */
  #handleWrite(args) {
    const data = args[1];
    logger$1.verbose("socket write (state: %d) %o", this.readyState, args);
    if (this.#resetScheduled) this.reset();
    this.#bufferedWrites.push(args);
    if (this.readyState === SocketController.PENDING) {
      const pendingData = Array.isArray(this.socket._pendingData) ? this.socket._pendingData : [];
      unwrapPendingData(data, (chunk, chunkEncoding) => {
        pendingData.push({
          chunk,
          encoding: chunkEncoding
        });
      });
      this.socket._pendingData = pendingData;
      if (this.socket.listenerCount("internal:write") === 0) {
        logger$1.verbose("no server data listeners, scheduling to the next tick...");
        process.nextTick(() => {
          this.#push(data);
        });
      } else this.#push(data);
    } else this.#push(data);
    switch (this.readyState) {
      case SocketController.PENDING:
        if (!this.#bufferedWrites.includes(args)) this.#bufferedWrites.push(args);
        this.#acknowledgeWrite(args);
        return;
      case SocketController.CLAIMED:
        this.#removeBufferedWrite(args);
        this.#acknowledgeWrite(args);
        return;
      case SocketController.PASSTHROUGH:
        if (!this.#removeBufferedWrite(args)) return;
        if (this.#passthroughSocket && (!this.#realHandleSwapped || this.#passthroughSocket.writableLength > 0)) {
          writePendingData(this.#passthroughSocket, data, args[2], args[3]);
          return;
        }
        this.#realWriteGeneric.apply(this.socket, args);
    }
  }
  /**
  * Complete the given write by invoking its callback. The callback is
  * then removed from the write entry so flushing that entry later
  * (e.g. on passthrough) does not invoke it twice.
  */
  #acknowledgeWrite(args) {
    const callback = args[3];
    if (typeof callback === "function") {
      callback();
      args[3] = void 0;
    }
  }
  #removeBufferedWrite(args) {
    const index = this.#bufferedWrites.indexOf(args);
    if (index === -1) return false;
    this.#bufferedWrites.splice(index, 1);
    return true;
  }
  /**
  * Emulate the connection notification if the socket is still
  * pending after its connection request, has no writes buffered,
  * and its client appears to wait for that notification.
  */
  emulateConnectIfIdle() {
    if (this.readyState === SocketController.PENDING && this.#bufferedWrites.length === 0 && this.isAwaitingConnect()) {
      logger$1.verbose('assume connect->write socket, calling "connect" listeners...');
      this.emulateConnect();
    }
  }
  /**
  * Whether the client appears to wait for the connection
  * notification before writing (e.g. Undici).
  */
  isAwaitingConnect() {
    return this.socket.connecting && this.socket.listenerCount("connect") > 0;
  }
  emulateConnect() {
    this.#connectEmulated = this.socket.connecting;
    Reflect.set(this.socket, "connecting", false);
    for (const listener of this.socket.rawListeners("connect")) listener.apply(this.socket);
  }
  /**
  * Invoke the callback once this claimed socket is connected: upon
  * the mocked connection completing, or right away for a socket
  * that is already connected (e.g. a kept-alive socket reused for
  * the next exchange, a TLS socket over a connected transport).
  */
  whenConnected(callback) {
    if (this.socket.connecting || this.#connectEmulated) {
      this.socket.once("connect", callback);
      return;
    }
    callback();
  }
  /**
  * Push the given data to the server socket.
  * This has no effect on the public-facing socket and is used
  * only for the interceptors to subscribe to "socket.on('data')"
  * before the data is actually written anywhere.
  */
  #push = (data) => {
    if (data == null) return;
    logger$1.verbose("server push %o", data);
    unwrapPendingData(data, (chunk, encoding) => {
      logger$1.verbose('server emitting "data" %o', {
        chunk,
        encoding
      });
      this.socket.emit("internal:write", chunk, encoding);
    });
  };
  #onRealSocketConnect = () => {
    if (!this.#passthroughSocket) return;
    if (this.socket.destroyed) {
      this.#passthroughSocket.destroy();
      return;
    }
    this.#swapRealHandle(this.#passthroughSocket);
    this.socket.emit("connect");
    this.socket.emit("ready");
  };
  /**
  * Take over the handle of the given real (passthrough) connection
  * so the client socket carries its traffic natively from now on.
  */
  #swapRealHandle(realSocket) {
    const replacedHandle = this.socket._handle;
    const wasUnrefed = replacedHandle != null && typeof replacedHandle.hasRef === "function" && !replacedHandle.hasRef();
    this.socket._handle = realSocket._handle;
    this.#realHandleSwapped = true;
    if (wasUnrefed) this.socket._handle.unref?.();
    if (replacedHandle != null) {
      replacedHandle.close();
      replacedHandle._parent?.close();
    }
    Reflect.set(this.socket, "connecting", false);
    this.socket.remoteAddress;
  }
  #onRealSocketConnectionAttemptFailed = (address, port, family, error) => {
    this.socket.emit("connectionAttemptFailed", address, port, family, error);
  };
  #onRealSocketConnectionAttemptTimeout = (address, port, family) => {
    this.socket.emit("connectionAttemptTimeout", address, port, family);
  };
  #onRealSocketData = (data) => {
    logger$1.verbose('real socket "data" event %o', data);
    this.socket._unrefTimer();
    if (this.#readsCorked) {
      logger$1.verbose("reads are corked, buffering the data...");
      this.#corkedReads.push({
        type: "data",
        chunk: data
      });
      return;
    }
    if (!this.socket.push(data)) {
      logger$1.verbose("client socket forbade more pushes, pausing the passthrough socket...");
      this.#passthroughSocket?.pause();
    }
  };
  #onRealSocketError = (error) => {
    logger$1.verbose('real socket "error" event %o', error);
    if (this.socket.destroyed) {
      logger$1.verbose("real socket errored but client socket already destroyed, skipping...");
      return;
    }
    logger$1.verbose("real socket errored, forwarding %o", error);
    this.socket.destroy(error);
    if (this.#realHandleSwapped) process.nextTick(() => this.socket.emit("close", true));
  };
  #onRealSocketEnd = () => {
    this.socket._unrefTimer();
    if (this.#readsCorked) {
      this.#corkedReads.push({ type: "end" });
      return;
    }
    this.#clientEndPushed = true;
    this.socket.push(null);
  };
  #onRealSocketClose = (hadError) => {
    if (this.#realHandleSwapped && this.socket._handle) this.socket._handle.shutdown = () => 1;
    if (this.#readsCorked) {
      this.#corkedReads.push({
        type: "close",
        hadError
      });
      return;
    }
    if (this.#clientCloseEmitted) return;
    if (this.socket.destroyed && !this.#realHandleSwapped) return;
    this.#emitClientClose(hadError);
  };
  /**
  * Emit the "close" event on the client socket, honoring the order
  * of the socket teardown events.
  * @note The client may be paused with the received data (and the
  * end-of-stream) still buffered. Node.js never emits "close" before
  * "end" on a gracefully closed connection: the teardown waits until
  * the consumer reads the buffered data.
  */
  #emitClientClose(hadError) {
    if (this.#clientCloseEmitted) return;
    if (this.#clientEndPushed && !this.socket.readableEnded && !this.socket.destroyed) {
      let closeDelivered = false;
      const deliverClose = (hadErrorOverride) => {
        if (closeDelivered) return;
        closeDelivered = true;
        process.nextTick(() => {
          this.#emitClientClose(hadErrorOverride ?? hadError);
        });
      };
      this.socket.once("end", () => {
        deliverClose();
      });
      const realDestroy = this.socket._destroy;
      this.socket._destroy = (error, callback) => {
        deliverClose(error != null);
        return realDestroy.call(this.socket, error, callback);
      };
      return;
    }
    this.socket.destroy();
    if (this.#realHandleSwapped) this.socket.emit("close", hadError);
  }
  #onMockSocketDrain = () => {
    logger$1.verbose("client socket drained!");
    this.#passthroughSocket?.resume();
  };
  /**
  * Forward the client's half-close to the passthrough socket.
  * The client's writable side may finish before the real handle is
  * swapped in ("_final" of a connected client runs against the mock
  * handle), leaving the FIN unsent. Once the handle is swapped, the
  * client's own shutdown reaches the real connection natively.
  */
  #forwardClientFinish = () => {
    if (!this.#realHandleSwapped) this.#passthroughSocket?.end();
  };
  /**
  * Suspend forwarding of the passthrough socket events ("data", "end", "close")
  * to the client socket. The events are buffered in order until `uncorkReads()`
  * is called. This allows the consumer to delay the delivery of the original
  * response to the client (e.g. until its own asynchronous logic settles).
  *
  * @note Pausing the client socket is not enough to delay the delivery.
  * Consumers like Undici read the pushed data from a paused socket
  * directly via `socket.read()`, which is unaffected by `socket.pause()`.
  */
  corkReads() {
    this.#readsCorked = true;
  }
  /**
  * Resume forwarding of the passthrough socket events to the client socket,
  * replaying any events buffered while the reads were corked.
  */
  uncorkReads() {
    if (!this.#readsCorked) return;
    this.#readsCorked = false;
    for (const corkedRead of this.#corkedReads.splice(0)) switch (corkedRead.type) {
      case "data":
        if (!this.socket.push(corkedRead.chunk)) {
          logger$1.verbose("client socket forbade more pushes, pausing the passthrough socket...");
          this.#passthroughSocket?.pause();
        }
        break;
      case "end":
        this.#clientEndPushed = true;
        this.socket.push(null);
        break;
      case "close":
        this.#emitClientClose(corkedRead.hadError);
    }
  }
  claim() {
    super.claim();
    if (this.socket.destroyed) {
      logger$1.verbose("socket already destroyed, skipping claim...");
      return;
    }
    if (!this.socket.connecting && !this.#connectEmulated) {
      logger$1.verbose("socket already connected, skipping claim...");
      return;
    }
    logger$1.verbose("-> claim!");
    this.socket._handle.getsockname = (addressInfo) => {
      Object.assign(addressInfo, getLocalAddressInfoByConnectionOptions(this.#connectionOptions));
      return 0;
    };
    this.socket._handle.getpeername = (addressInfo) => {
      Object.assign(addressInfo, getAddressInfoByConnectionOptions(this.#connectionOptions));
      return 0;
    };
    this.#bufferedWrites = [];
    this.socket._pendingData = null;
    this.socket._pendingEncoding = "";
    this.pendingConnection.promise.then(([request, handle]) => {
      logger$1.verbose("connection request resolved, mocking the connection...");
      if (this.#connectEmulated) Reflect.set(this.socket, "connecting", true);
      request.oncomplete(0, handle, request, true, true);
    });
  }
  passthrough(flushPendingData) {
    super.passthrough();
    logger$1.verbose("-> passthrough!");
    const createRealSocket = () => {
      const realSocket2 = this.#retargetedConnectionOptions ? this.#createDirectConnection(this.#retargetedConnectionOptions) : this.createConnection();
      realSocket2[kPatched] = true;
      realSocket2.allowHalfOpen = true;
      if (this.socket.timeout != null) realSocket2.setTimeout(this.socket.timeout);
      return realSocket2;
    };
    const realSocket = this.#passthroughSocket && !this.#passthroughSocket.destroyed ? this.#passthroughSocket : createRealSocket();
    const isNewConnection = realSocket !== this.#passthroughSocket;
    this.#passthroughSocket = realSocket;
    if (this.#bufferedWrites.length === 0) logger$1.verbose("passthrough with empty writes buffer (state: %d)", this.readyState);
    for (let i = 0; i < this.#bufferedWrites.length; i++) {
      const pendingWrite = this.#bufferedWrites[i];
      if (i === 0 && typeof flushPendingData === "function") {
        const data2 = pendingWrite[1];
        const encoding2 = pendingWrite[2];
        flushPendingData(data2, encoding2, (nextData) => {
          pendingWrite[1] = nextData;
        });
      }
      const [, data, encoding, callback] = pendingWrite;
      writePendingData(realSocket, data, encoding, callback);
    }
    this.#bufferedWrites = [];
    this.socket._pendingData = null;
    this.socket._pendingEncoding = "";
    this.socket.address = realSocket.address.bind(realSocket);
    this.socket.removeListener("drain", this.#onMockSocketDrain);
    this.socket.on("drain", this.#onMockSocketDrain);
    if (isNewConnection) {
      this.#removePassthroughSocketListeners = this.addPassthroughSocketListeners(realSocket);
      realSocket.once("close", this.#removePassthroughSocketListeners);
      if (!realSocket.connecting) this.#swapRealHandle(realSocket);
    }
    if (!this.#realHandleSwapped) {
      if (this.socket.writableFinished) this.#forwardClientFinish();
      else {
        this.socket.removeListener("finish", this.#forwardClientFinish);
        this.socket.once("finish", this.#forwardClientFinish);
      }
    }
    return realSocket;
  }
  /**
  * Forward events for the lifetime of the connection, including while
  * it is idle in an agent pool. Reusing it must not add more listeners.
  */
  addPassthroughSocketListeners(realSocket) {
    realSocket.once("connect", this.#onRealSocketConnect).on("connectionAttemptFailed", this.#onRealSocketConnectionAttemptFailed).on("connectionAttemptTimeout", this.#onRealSocketConnectionAttemptTimeout).on("data", this.#onRealSocketData).on("error", this.#onRealSocketError).on("end", this.#onRealSocketEnd).on("close", this.#onRealSocketClose);
    return () => {
      realSocket.removeListener("connect", this.#onRealSocketConnect).removeListener("connectionAttemptFailed", this.#onRealSocketConnectionAttemptFailed).removeListener("connectionAttemptTimeout", this.#onRealSocketConnectionAttemptTimeout).removeListener("data", this.#onRealSocketData).removeListener("error", this.#onRealSocketError).removeListener("end", this.#onRealSocketEnd).removeListener("close", this.#onRealSocketClose);
    };
  }
  /**
  * Dial the given target directly, bypassing the original
  * `createConnection`, which dials the originally requested target
  * (e.g. the proxy of a retargeted connection, see `retarget()`).
  */
  #createDirectConnection(connectionOptions) {
    const realSocket = new net.Socket();
    realSocket[kPatched] = true;
    return realSocket.connect(connectionOptions);
  }
};
var TlsSocketController = class extends TcpSocketController {
  /**
  * @note The TLS connection options must be provided explicitly.
  * They cannot be captured from "socket.connect()" like for plain
  * TCP sockets because "tls.connect()" fixes them at the TLS socket
  * construction, before its transport ever connects.
  */
  #tlsConnectionOptions;
  #secureConnectEmulated = false;
  constructor(socket, createConnection, tlsConnectionOptions) {
    super(socket, createConnection, tlsConnectionOptions);
    this.socket = socket;
    this.createConnection = createConnection;
    this.#tlsConnectionOptions = tlsConnectionOptions;
    if (!socket.connecting) setImmediate(() => {
      this.emulateConnectIfIdle();
    });
    socket.prependListener("secureConnect", () => {
      socket.alpnProtocol = socket._handle.getALPNNegotiatedProtocol();
    });
  }
  emulateConnect() {
    if (this.#tlsConnectionOptions) {
      const alpnProtocol = this.socket._handle.getALPNNegotiatedProtocol();
      this.#tlsConnectionOptions.ALPNProtocols = alpnProtocol ? [alpnProtocol] : [];
    }
    super.emulateConnect();
    this.#secureConnectEmulated = true;
    for (const listener of this.socket.rawListeners("secureConnect")) listener.apply(this.socket);
  }
  isAwaitingConnect() {
    if (!this.socket.connecting) return !this.#secureConnectEmulated && this.socket.secureConnecting && this.socket.listenerCount("secureConnect") > 0;
    return super.isAwaitingConnect();
  }
  claim() {
    if (this.socket.destroyed) {
      super.claim();
      return;
    }
    this.socket.prependOnceListener("secureConnect", () => {
      Reflect.set(this.socket, "authorized", false);
      Reflect.set(this.socket, "authorizationError", "MOCKED_CONNECTION_NOT_VERIFIED");
    });
    const handle = this.socket._handle;
    handle.start = () => void 0;
    handle.verifyError = () => void 0;
    handle.getSession = () => {
      return Buffer.from("mocked session");
    };
    const realTlsConnectOptions = getTlsConnectOptions(this.socket);
    if (realTlsConnectOptions) realTlsConnectOptions.checkServerIdentity = () => {
    };
    handle.getCipher = () => {
      return {
        name: "TLS_AES_256_GCM_SHA384",
        standardName: "TLS_AES_256_GCM_SHA384",
        version: "TLSv1.3"
      };
    };
    handle.getEphemeralKeyInfo = () => {
      return {
        type: "ECDH",
        name: "X25519",
        size: 253
      };
    };
    const requestedAlpnProtocols = this.#tlsConnectionOptions?.ALPNProtocols;
    if (Array.isArray(requestedAlpnProtocols) && requestedAlpnProtocols.length > 0) {
      const [preferredProtocol] = requestedAlpnProtocols;
      handle.getALPNNegotiatedProtocol = () => {
        return typeof preferredProtocol === "string" ? preferredProtocol : false;
      };
    }
    const emulateHandshake = () => {
      const mockedClientRandom = "0".repeat(64);
      const mockedSecret = "0".repeat(96);
      for (const keylogLabel of [
        "SERVER_HANDSHAKE_TRAFFIC_SECRET",
        "EXPORTER_SECRET",
        "SERVER_TRAFFIC_SECRET_0",
        "CLIENT_HANDSHAKE_TRAFFIC_SECRET",
        "CLIENT_TRAFFIC_SECRET_0"
      ]) this.socket.emit("keylog", Buffer.from(`${keylogLabel} ${mockedClientRandom} ${mockedSecret}
`));
      handle.onhandshakedone();
      handle.onnewsession(1, Buffer.from("mocked session"));
      handle.onnewsession(2, Buffer.from("mocked session"));
    };
    super.claim();
    if (this.socket.secureConnecting) this.whenConnected(emulateHandshake);
  }
  passthrough(flushPendingData) {
    const realSocket = super.passthrough(flushPendingData);
    for (const connectListener of this.socket.listeners("connect")) if (connectListener === this.socket._start || "listener" in connectListener && connectListener.listener === this.socket._start) this.socket.removeListener("connect", connectListener);
    return realSocket;
  }
  #onRealSocketSecure = () => {
    this.socket.emit("secure");
  };
  #onRealSocketSession = (session) => {
    this.socket.emit("session", session);
  };
  #onRealSocketKeylog = (line) => {
    this.socket.emit("keylog", line);
  };
  #onRealSocketOCSPResponse = (response) => {
    this.socket.emit("OCSPResponse", response);
  };
  addPassthroughSocketListeners(realSocket) {
    const removeTcpSocketListeners = super.addPassthroughSocketListeners(realSocket);
    realSocket.on("secure", this.#onRealSocketSecure).on("session", this.#onRealSocketSession).on("keylog", this.#onRealSocketKeylog).on("OCSPResponse", this.#onRealSocketOCSPResponse);
    return () => {
      removeTcpSocketListeners();
      realSocket.removeListener("secure", this.#onRealSocketSecure).removeListener("session", this.#onRealSocketSession).removeListener("keylog", this.#onRealSocketKeylog).removeListener("OCSPResponse", this.#onRealSocketOCSPResponse);
    };
  }
};
function normalizeTlsConnectArgs(args) {
  const netConnectArgs = normalizeNetConnectArgs(args);
  const options = netConnectArgs[0];
  const callback = netConnectArgs[1];
  if (args[0] !== null && typeof args[0] === "object") Object.assign(options, args[0]);
  else if (args[1] !== null && typeof args[1] === "object") Object.assign(options, args[1]);
  else if (args[2] !== null && typeof args[2] === "object") Object.assign(options, args[2]);
  return callback ? [options, callback] : [options];
}
globalThis.__MSW_INTERNAL_CONNECTION_CONTEXT ??= (() => {
  const context = new AsyncLocalStorage();
  return {
    run(callback) {
      return context.run({ consumed: false }, callback);
    },
    consume() {
      const connection = context.getStore();
      if (!connection || connection.consumed) return false;
      connection.consumed = true;
      return true;
    }
  };
})();
var SocketConnectionEvent = class extends TypedEvent {
  constructor(data) {
    super(...["connection", {}]);
    this.socket = data.socket;
    this.connectionOptions = data.connectionOptions;
    this.controller = data.controller;
  }
};
var logger = createLogger("socket");
var mockLookup = (hostname, dnsOptions, callback) => {
  const family = dnsOptions.family === 6 ? 6 : 4;
  const address = family === 6 ? "::1" : "127.0.0.1";
  process.nextTick(() => {
    if (dnsOptions.all) {
      callback(null, [{
        address,
        family
      }]);
      return;
    }
    callback(null, address, family);
  });
};
var SocketInterceptor = class extends Interceptor {
  static {
    this.symbol = /* @__PURE__ */ Symbol.for("socket-interceptor");
  }
  predicate() {
    return true;
  }
  setup() {
    const interceptor = this;
    let isCreatingPassthroughConnection = false;
    const socketControllers = /* @__PURE__ */ new WeakMap();
    const layeredTransports = /* @__PURE__ */ new WeakMap();
    const interceptConnection = (socket, controller, connectionOptions) => {
      socketControllers.set(socket, controller);
      process.nextTick(async () => {
        if (socket.destroyed) return;
        if (interceptor.listenerCount("connection") === 0) {
          controller.passthrough();
          return;
        }
        try {
          await interceptor.emitter.emitAsPromise(new SocketConnectionEvent({
            socket: controller.serverSocket,
            controller,
            connectionOptions
          }));
        } catch (error) {
          socket.destroy(error);
          return;
        }
        logger.verbose('emitted "connection" event!');
      });
    };
    this.subscriptions.push(
      /**
      * @note Intercept connections at the "net.Socket.prototype.connect"
      * level instead of patching the "net.connect()" module function.
      * ESM consumers snapshot the module bindings at import time
      * ("import * as net from 'node:net'"), so reassigning "net.connect"
      * is invisible to them. Every client connection ends up calling
      * "Socket.prototype.connect" (including the one made by the original
      * "net.connect()"), and prototype mutations are visible regardless
      * of how the module was imported.
      */
      patchesRegistry.applyPatch(net.Socket.prototype, "connect", (realSocketConnect) => {
        return function connect(...args) {
          const socket = this;
          if (socket[kPatched] || isCreatingPassthroughConnection) return realSocketConnect.apply(socket, args);
          if (globalThis.__MSW_INTERNAL_CONNECTION_CONTEXT?.consume()) {
            socket[kPatched] = true;
            return realSocketConnect.apply(socket, args);
          }
          logger.verbose("socket.connect() %o", args);
          const connectArgs = Array.isArray(args[0]) ? args[0] : args;
          const [transportConnectionOptions, connectionCallback] = normalizeNetConnectArgs(connectArgs);
          logger.verbose("connection options %o", {
            transportConnectionOptions,
            connectionCallback
          });
          let controller;
          let connectionOptions;
          if (socket instanceof tls.TLSSocket) {
            const realTlsConnectionOptions = getTlsConnectOptions(socket);
            const [tlsConnectionOptions] = normalizeTlsConnectArgs([{
              ...transportConnectionOptions,
              ...realTlsConnectionOptions
            }]);
            connectionOptions = tlsConnectionOptions;
            controller = new TlsSocketController(socket, () => {
              isCreatingPassthroughConnection = true;
              try {
                return tls.connect(tlsConnectionOptions);
              } finally {
                isCreatingPassthroughConnection = false;
              }
            }, tlsConnectionOptions);
          } else {
            const passthroughArgs = connectArgs.filter((arg) => {
              return typeof arg !== "function";
            });
            const socketOptions = connectArgs[0] !== null && typeof connectArgs[0] === "object" && !("href" in connectArgs[0]) ? connectArgs[0] : {};
            connectionOptions = transportConnectionOptions;
            controller = new TcpSocketController(socket, () => {
              const passthroughSocket = new net.Socket(socketOptions);
              Reflect.apply(realSocketConnect, passthroughSocket, passthroughArgs);
              return passthroughSocket;
            });
          }
          interceptConnection(socket, controller, connectionOptions);
          logger.verbose("connecting the socket...");
          const mockConnectionOptions = { ...transportConnectionOptions };
          mockConnectionOptions.lookup = mockLookup;
          try {
            return socket.connect(mockConnectionOptions, connectionCallback ?? void 0);
          } catch (error) {
            socket.destroy();
            throw error;
          }
        };
      }),
      /**
      * @note "tls.connect({ socket })" layers TLS over a caller-provided
      * transport instead of connecting a transport of its own, so its
      * TLS socket never reaches the "connect" patch above. Give the TLS
      * layer of such a socket a fresh handle, like "tls.connect()" does
      * for the TLS sockets it creates itself, instead of the transport's:
      * the handshake must not run natively over an intercepted transport
      * (e.g. a never-connected mocked tunnel).
      */
      patchesRegistry.applyPatch(tls.TLSSocket.prototype, "_wrapHandle", (realWrapHandle) => {
        return function _wrapHandle(wrap, handle, wrapHasActiveWriteFromPrevOwner) {
          const transportController = wrap ? socketControllers.get(wrap) : void 0;
          if (!transportController || isCreatingPassthroughConnection) return realWrapHandle.call(this, wrap, handle, wrapHasActiveWriteFromPrevOwner);
          layeredTransports.set(this, transportController);
          return realWrapHandle.call(this, wrap, void 0, false);
        };
      }),
      /**
      * @note "tls.connect({ socket })" starts the handshake right after
      * constructing the TLS socket with its connection options set.
      * Intercept the connection at that point. The handshake itself
      * must not start over the fresh handle: a claimed connection
      * emulates it, a passed-through one performs it on the real
      * connection whose handle the socket inherits.
      */
      patchesRegistry.applyPatch(tls.TLSSocket.prototype, "_start", (realStart) => {
        return function _start() {
          const socket = this;
          const transportController = layeredTransports.get(socket);
          if (!transportController) return realStart.call(socket);
          if (socketControllers.has(socket)) return;
          const [tlsConnectionOptions] = normalizeTlsConnectArgs([{
            ...transportController.connectionOptions,
            ...getTlsConnectOptions(socket)
          }]);
          delete tlsConnectionOptions.socket;
          const controller = new TlsSocketController(socket, () => {
            isCreatingPassthroughConnection = true;
            try {
              return tls.connect({
                ...tlsConnectionOptions,
                socket: transportController.createTransport()
              });
            } finally {
              isCreatingPassthroughConnection = false;
            }
          }, tlsConnectionOptions);
          interceptConnection(socket, controller, tlsConnectionOptions);
        };
      }),
      this.#stopReusingUnpatchedSockets()
    );
  }
  /**
  * Prevent the `net.Socket` instances created before this interceptor
  * was applied from getting reused by an `Agent`. Purging them from the
  * keep-alive pool forces the agent to establish new (intercepted)
  * connections instead.
  */
  #stopReusingUnpatchedSockets() {
    if (typeof http.Agent.prototype.addRequest !== "function") return () => {
    };
    return patchesRegistry.applyPatch(http.Agent.prototype, "addRequest", (realAddRequest) => {
      return function(...args) {
        for (const sockets of Object.values(this.freeSockets)) {
          if (sockets == null) continue;
          for (const socket of sockets) if (!socket[kPatched]) socket.destroy();
        }
        return realAddRequest?.apply(this, args);
      };
    });
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/source-XQ6IsB3Z.js
import { IncomingMessage, METHODS, STATUS_CODES, ServerResponse } from "node:http";
import { AsyncLocalStorage as AsyncLocalStorage2 } from "node:async_hooks";
import net2 from "node:net";
import tls2 from "node:tls";
import { Readable } from "node:stream";
import fs from "node:fs";

// node_modules/.pnpm/@open-draft+until@3.0.1/node_modules/@open-draft/until/lib/index.js
async function until(callback) {
  try {
    return [null, await callback().catch((error) => {
      throw error;
    })];
  } catch (error) {
    return [error, null];
  }
}

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/source-XQ6IsB3Z.js
var __create2 = Object.create;
var __defProp2 = Object.defineProperty;
var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
var __getOwnPropNames2 = Object.getOwnPropertyNames;
var __getProtoOf2 = Object.getPrototypeOf;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
var __copyProps2 = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames2(from), i = 0, n = keys.length, key; i < n; i++) {
    key = keys[i];
    if (!__hasOwnProp2.call(to, key) && key !== except) __defProp2(to, key, {
      get: ((k) => from[k]).bind(null, key),
      enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable
    });
  }
  return to;
};
var __toESM2 = (mod, isNodeMode, target) => (target = mod != null ? __create2(__getProtoOf2(mod)) : {}, __copyProps2(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp2.call(mod, "default") ? __defProp2(target, "default", {
  value: mod,
  enumerable: true
}) : target, mod));
var requestContext = new AsyncLocalStorage2();
function runInRequestContext(callback, logger3) {
  if (requestContext.getStore()) return callback();
  const context = {
    initiator: void 0,
    logger: logger3
  };
  return requestContext.run(context, () => {
    const initiator = callback();
    context.initiator = initiator;
    return initiator;
  });
}
var logger2 = createLogger("http-request");
function forwardHttpEvents(options) {
  const controller = new AbortController();
  const { source, emitter, predicate, responsePredicate } = options;
  source.on("request", async (event) => {
    if (predicate(event.initiator)) {
      logger2.verbose('forwarding "request" event %o', { requestId: event.requestId });
      await emitter.emitAsPromise(event);
    }
  }, { signal: controller.signal });
  const responseListener = async (event) => {
    if (predicate(event.initiator) && (responsePredicate == null || responsePredicate(event))) {
      logger2.verbose('forwarding "response" event %o', {
        requestId: event.requestId,
        responseType: event.responseType
      });
      await emitter.emitAsPromise(event);
    }
  };
  const unhandledExceptionListener = async (event) => {
    if (predicate(event.initiator)) {
      logger2.verbose('forwarding "unhandledException" event %o', { requestId: event.requestId });
      await emitter.emitAsPromise(event);
    }
  };
  const addResponseListener = () => {
    if (!source.listeners("response").includes(responseListener)) source.on("response", responseListener, { signal: controller.signal });
  };
  const addUnhandledExceptionListener = () => {
    if (!source.listeners("unhandledException").includes(unhandledExceptionListener)) source.on("unhandledException", unhandledExceptionListener, { signal: controller.signal });
  };
  if (emitter.listenerCount("response") > 0) addResponseListener();
  if (emitter.listenerCount("unhandledException") > 0) addUnhandledExceptionListener();
  emitter.hooks.on("newListener", (type) => {
    if (type === "response") addResponseListener();
    if (type === "unhandledException") addUnhandledExceptionListener();
  }, {
    signal: controller.signal,
    persist: true
  });
  emitter.hooks.on("removeListener", (type) => {
    if (type === "response" && emitter.listenerCount("response") === 0) source.removeListener("response", responseListener);
    if (type === "unhandledException" && emitter.listenerCount("unhandledException") === 0) source.removeListener("unhandledException", unhandledExceptionListener);
  }, {
    signal: controller.signal,
    persist: true
  });
  return () => {
    controller.abort();
  };
}
var HttpRequestEvent = class extends TypedEvent {
  constructor(data) {
    super(...["request", {}]);
    this.request = data.request;
    this.requestId = data.requestId;
    this.initiator = data.initiator;
    this.controller = data.controller;
  }
};
var HttpResponseEvent = class extends TypedEvent {
  constructor(data) {
    super(...["response", {}]);
    this.response = data.response;
    this.responseType = data.responseType;
    this.request = data.request;
    this.requestId = data.requestId;
    this.initiator = data.initiator;
  }
};
var UnhandledHttpException = class extends TypedEvent {
  constructor(data) {
    super(...["unhandledException", {}]);
    this.error = data.error;
    this.request = data.request;
    this.requestId = data.requestId;
    this.initiator = data.initiator;
    this.controller = data.controller;
  }
};
function connectionOptionsToUrl(options, socket) {
  const isIPv6 = net2.isIPv6(options.host || "");
  const protocol = socket instanceof tls2.TLSSocket ? "https:" : getProtocolByConnectionOptions(options);
  const host = options.host || "localhost";
  const url = new URL(`${protocol}//${isIPv6 ? `[${host}]` : host}`);
  if (options.path) url.pathname = options.path;
  if (options.port) url.port = options.port.toString();
  if (options.auth) {
    const [username, password] = options.auth.split(":");
    url.username = encodeURIComponent(username);
    url.password = encodeURIComponent(password);
  }
  return url;
}
function getProtocolByConnectionOptions(options) {
  if (options.protocol) return options.protocol;
  if (options.port === 443) return "https:";
  return "http:";
}
var import_constants = /* @__PURE__ */ __toESM2((/* @__PURE__ */ __commonJSMin(((exports) => {
  Object.defineProperty(exports, "__esModule", { value: true });
  exports.SPECIAL_HEADERS = exports.MINOR = exports.MAJOR = exports.QDTEXT = exports.CONNECTION_TOKEN_CHARS = exports.RELAXED_HEADER_CHARS = exports.HEADER_CHARS = exports.HTAB_SP_VCHAR_OBS_TEXT = exports.SP = exports.HTAB = exports.TOKEN = exports.HEX = exports.URL_CHAR = exports.USERINFO_CHARS = exports.MARK = exports.ALPHANUM = exports.DIGIT = exports.HEX_MAP = exports.NUM_MAP = exports.ALPHA = exports.METHODS = exports.METHODS_HTTP = exports.METHODS_HTTP2 = exports.METHODS_HTTP1 = exports.METHODS_RTSP = exports.METHODS_RAOP = exports.METHODS_AIRPLAY = exports.METHODS_ICECAST = exports.METHODS_NON_STANDARD = exports.METHODS_CALDAV = exports.METHODS_UPNP = exports.METHODS_SUBVERSION = exports.METHODS_WEBDAV = exports.METHODS_BASIC_HTTP = exports.METHODS_HTTP1_HEAD = exports.HEADER_STATE = exports.FINISH = exports.STATUSES = exports.LENIENT_FLAGS = exports.FLAGS = exports.TYPE = exports.ERROR = void 0;
  exports.ERROR = {
    OK: 0,
    INTERNAL: 1,
    STRICT: 2,
    CR_EXPECTED: 25,
    LF_EXPECTED: 3,
    UNEXPECTED_CONTENT_LENGTH: 4,
    UNEXPECTED_SPACE: 30,
    CLOSED_CONNECTION: 5,
    INVALID_METHOD: 6,
    INVALID_URL: 7,
    INVALID_CONSTANT: 8,
    INVALID_VERSION: 9,
    INVALID_HEADER_TOKEN: 10,
    INVALID_CONTENT_LENGTH: 11,
    INVALID_CHUNK_SIZE: 12,
    INVALID_STATUS: 13,
    INVALID_EOF_STATE: 14,
    INVALID_TRANSFER_ENCODING: 15,
    CB_MESSAGE_BEGIN: 16,
    CB_HEADERS_COMPLETE: 17,
    CB_MESSAGE_COMPLETE: 18,
    CB_CHUNK_HEADER: 19,
    CB_CHUNK_COMPLETE: 20,
    PAUSED: 21,
    PAUSED_UPGRADE: 22,
    PAUSED_H2_UPGRADE: 23,
    USER: 24,
    CB_URL_COMPLETE: 26,
    CB_STATUS_COMPLETE: 27,
    CB_METHOD_COMPLETE: 32,
    CB_VERSION_COMPLETE: 33,
    CB_HEADER_FIELD_COMPLETE: 28,
    CB_HEADER_VALUE_COMPLETE: 29,
    CB_CHUNK_EXTENSION_NAME_COMPLETE: 34,
    CB_CHUNK_EXTENSION_VALUE_COMPLETE: 35,
    CB_RESET: 31,
    CB_PROTOCOL_COMPLETE: 38
  };
  exports.TYPE = {
    BOTH: 0,
    REQUEST: 1,
    RESPONSE: 2
  };
  exports.FLAGS = {
    CONNECTION_KEEP_ALIVE: 1,
    CONNECTION_CLOSE: 2,
    CONNECTION_UPGRADE: 4,
    CHUNKED: 8,
    UPGRADE: 16,
    CONTENT_LENGTH: 32,
    SKIPBODY: 64,
    TRAILING: 128,
    TRANSFER_ENCODING: 512
  };
  exports.LENIENT_FLAGS = {
    HEADERS: 1,
    CHUNKED_LENGTH: 2,
    KEEP_ALIVE: 4,
    TRANSFER_ENCODING: 8,
    VERSION: 16,
    DATA_AFTER_CLOSE: 32,
    OPTIONAL_LF_AFTER_CR: 64,
    OPTIONAL_CRLF_AFTER_CHUNK: 128,
    OPTIONAL_CR_BEFORE_LF: 256,
    SPACES_AFTER_CHUNK_SIZE: 512,
    HEADER_VALUE_RELAXED: 1024
  };
  exports.STATUSES = {
    CONTINUE: 100,
    SWITCHING_PROTOCOLS: 101,
    PROCESSING: 102,
    EARLY_HINTS: 103,
    RESPONSE_IS_STALE: 110,
    REVALIDATION_FAILED: 111,
    DISCONNECTED_OPERATION: 112,
    HEURISTIC_EXPIRATION: 113,
    MISCELLANEOUS_WARNING: 199,
    OK: 200,
    CREATED: 201,
    ACCEPTED: 202,
    NON_AUTHORITATIVE_INFORMATION: 203,
    NO_CONTENT: 204,
    RESET_CONTENT: 205,
    PARTIAL_CONTENT: 206,
    MULTI_STATUS: 207,
    ALREADY_REPORTED: 208,
    TRANSFORMATION_APPLIED: 214,
    IM_USED: 226,
    MISCELLANEOUS_PERSISTENT_WARNING: 299,
    MULTIPLE_CHOICES: 300,
    MOVED_PERMANENTLY: 301,
    FOUND: 302,
    SEE_OTHER: 303,
    NOT_MODIFIED: 304,
    USE_PROXY: 305,
    SWITCH_PROXY: 306,
    TEMPORARY_REDIRECT: 307,
    PERMANENT_REDIRECT: 308,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    PAYMENT_REQUIRED: 402,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    METHOD_NOT_ALLOWED: 405,
    NOT_ACCEPTABLE: 406,
    PROXY_AUTHENTICATION_REQUIRED: 407,
    REQUEST_TIMEOUT: 408,
    CONFLICT: 409,
    GONE: 410,
    LENGTH_REQUIRED: 411,
    PRECONDITION_FAILED: 412,
    PAYLOAD_TOO_LARGE: 413,
    URI_TOO_LONG: 414,
    UNSUPPORTED_MEDIA_TYPE: 415,
    RANGE_NOT_SATISFIABLE: 416,
    EXPECTATION_FAILED: 417,
    IM_A_TEAPOT: 418,
    PAGE_EXPIRED: 419,
    ENHANCE_YOUR_CALM: 420,
    MISDIRECTED_REQUEST: 421,
    UNPROCESSABLE_ENTITY: 422,
    LOCKED: 423,
    FAILED_DEPENDENCY: 424,
    TOO_EARLY: 425,
    UPGRADE_REQUIRED: 426,
    PRECONDITION_REQUIRED: 428,
    TOO_MANY_REQUESTS: 429,
    REQUEST_HEADER_FIELDS_TOO_LARGE_UNOFFICIAL: 430,
    REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
    LOGIN_TIMEOUT: 440,
    NO_RESPONSE: 444,
    RETRY_WITH: 449,
    BLOCKED_BY_PARENTAL_CONTROL: 450,
    UNAVAILABLE_FOR_LEGAL_REASONS: 451,
    CLIENT_CLOSED_LOAD_BALANCED_REQUEST: 460,
    INVALID_X_FORWARDED_FOR: 463,
    REQUEST_HEADER_TOO_LARGE: 494,
    SSL_CERTIFICATE_ERROR: 495,
    SSL_CERTIFICATE_REQUIRED: 496,
    HTTP_REQUEST_SENT_TO_HTTPS_PORT: 497,
    INVALID_TOKEN: 498,
    CLIENT_CLOSED_REQUEST: 499,
    INTERNAL_SERVER_ERROR: 500,
    NOT_IMPLEMENTED: 501,
    BAD_GATEWAY: 502,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
    HTTP_VERSION_NOT_SUPPORTED: 505,
    VARIANT_ALSO_NEGOTIATES: 506,
    INSUFFICIENT_STORAGE: 507,
    LOOP_DETECTED: 508,
    BANDWIDTH_LIMIT_EXCEEDED: 509,
    NOT_EXTENDED: 510,
    NETWORK_AUTHENTICATION_REQUIRED: 511,
    WEB_SERVER_UNKNOWN_ERROR: 520,
    WEB_SERVER_IS_DOWN: 521,
    CONNECTION_TIMEOUT: 522,
    ORIGIN_IS_UNREACHABLE: 523,
    TIMEOUT_OCCURED: 524,
    SSL_HANDSHAKE_FAILED: 525,
    INVALID_SSL_CERTIFICATE: 526,
    RAILGUN_ERROR: 527,
    SITE_IS_OVERLOADED: 529,
    SITE_IS_FROZEN: 530,
    IDENTITY_PROVIDER_AUTHENTICATION_ERROR: 561,
    NETWORK_READ_TIMEOUT: 598,
    NETWORK_CONNECT_TIMEOUT: 599
  };
  exports.FINISH = {
    SAFE: 0,
    SAFE_WITH_CB: 1,
    UNSAFE: 2
  };
  exports.HEADER_STATE = {
    GENERAL: 0,
    CONNECTION: 1,
    CONTENT_LENGTH: 2,
    TRANSFER_ENCODING: 3,
    UPGRADE: 4,
    CONNECTION_KEEP_ALIVE: 5,
    CONNECTION_CLOSE: 6,
    CONNECTION_UPGRADE: 7,
    TRANSFER_ENCODING_CHUNKED: 8
  };
  exports.METHODS_HTTP1_HEAD = { HEAD: 2 };
  exports.METHODS_BASIC_HTTP = {
    DELETE: 0,
    GET: 1,
    ...exports.METHODS_HTTP1_HEAD,
    POST: 3,
    PUT: 4,
    CONNECT: 5,
    OPTIONS: 6,
    TRACE: 7,
    /**
    * @see https://www.rfc-editor.org/rfc/rfc5789.html
    */
    PATCH: 28,
    LINK: 31,
    UNLINK: 32
  };
  exports.METHODS_WEBDAV = {
    COPY: 8,
    LOCK: 9,
    MKCOL: 10,
    MOVE: 11,
    PROPFIND: 12,
    PROPPATCH: 13,
    SEARCH: 14,
    UNLOCK: 15,
    BIND: 16,
    REBIND: 17,
    UNBIND: 18,
    ACL: 19
  };
  exports.METHODS_SUBVERSION = {
    REPORT: 20,
    MKACTIVITY: 21,
    CHECKOUT: 22,
    MERGE: 23
  };
  exports.METHODS_UPNP = {
    "M-SEARCH": 24,
    NOTIFY: 25,
    SUBSCRIBE: 26,
    UNSUBSCRIBE: 27
  };
  exports.METHODS_CALDAV = { MKCALENDAR: 30 };
  exports.METHODS_NON_STANDARD = {
    /**
    * Not defined in any RFC but commonly used
    */
    PURGE: 29,
    QUERY: 46
  };
  exports.METHODS_ICECAST = { SOURCE: 33 };
  exports.METHODS_AIRPLAY = {
    GET: 1,
    POST: 3
  };
  exports.METHODS_RAOP = { FLUSH: 45 };
  exports.METHODS_RTSP = {
    OPTIONS: exports.METHODS_BASIC_HTTP.OPTIONS,
    DESCRIBE: 35,
    ANNOUNCE: 36,
    SETUP: 37,
    PLAY: 38,
    PAUSE: 39,
    TEARDOWN: 40,
    GET_PARAMETER: 41,
    SET_PARAMETER: 42,
    REDIRECT: 43,
    RECORD: 44,
    ...exports.METHODS_AIRPLAY,
    ...exports.METHODS_RAOP
  };
  exports.METHODS_HTTP1 = {
    ...exports.METHODS_BASIC_HTTP,
    ...exports.METHODS_WEBDAV,
    ...exports.METHODS_SUBVERSION,
    ...exports.METHODS_UPNP,
    ...exports.METHODS_CALDAV,
    ...exports.METHODS_NON_STANDARD,
    ...exports.METHODS_ICECAST
  };
  exports.METHODS_HTTP2 = {
    /**
    * RFC-9113, section 11.6
    * @see https://www.rfc-editor.org/rfc/rfc9113.html#preface
    */
    PRI: 34
  };
  exports.METHODS_HTTP = {
    ...exports.METHODS_HTTP1,
    ...exports.METHODS_HTTP2
  };
  exports.METHODS = {
    ...exports.METHODS_HTTP1,
    ...exports.METHODS_HTTP2,
    ...exports.METHODS_RTSP
  };
  exports.ALPHA = [
    "A",
    "a",
    "B",
    "b",
    "C",
    "c",
    "D",
    "d",
    "E",
    "e",
    "F",
    "f",
    "G",
    "g",
    "H",
    "h",
    "I",
    "i",
    "J",
    "j",
    "K",
    "k",
    "L",
    "l",
    "M",
    "m",
    "N",
    "n",
    "O",
    "o",
    "P",
    "p",
    "Q",
    "q",
    "R",
    "r",
    "S",
    "s",
    "T",
    "t",
    "U",
    "u",
    "V",
    "v",
    "W",
    "w",
    "X",
    "x",
    "Y",
    "y",
    "Z",
    "z"
  ];
  exports.NUM_MAP = {
    0: 0,
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9
  };
  exports.HEX_MAP = {
    0: 0,
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    A: 10,
    B: 11,
    C: 12,
    D: 13,
    E: 14,
    F: 15,
    a: 10,
    b: 11,
    c: 12,
    d: 13,
    e: 14,
    f: 15
  };
  exports.DIGIT = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9"
  ];
  exports.ALPHANUM = [...exports.ALPHA, ...exports.DIGIT];
  exports.MARK = [
    "-",
    "_",
    ".",
    "!",
    "~",
    "*",
    "'",
    "(",
    ")"
  ];
  exports.USERINFO_CHARS = [
    ...exports.ALPHANUM,
    ...exports.MARK,
    "%",
    ";",
    ":",
    "&",
    "=",
    "+",
    "$",
    ","
  ];
  exports.URL_CHAR = [
    "!",
    '"',
    "$",
    "%",
    "&",
    "'",
    "(",
    ")",
    "*",
    "+",
    ",",
    "-",
    ".",
    "/",
    ":",
    ";",
    "<",
    "=",
    ">",
    "@",
    "[",
    "\\",
    "]",
    "^",
    "_",
    "`",
    "{",
    "|",
    "}",
    "~",
    ...exports.ALPHANUM
  ];
  exports.HEX = [
    ...exports.DIGIT,
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F"
  ];
  exports.TOKEN = [
    "!",
    "#",
    "$",
    "%",
    "&",
    "'",
    "*",
    "+",
    "-",
    ".",
    "^",
    "_",
    "`",
    "|",
    "~",
    ...exports.ALPHANUM
  ];
  exports.HTAB = ["	"];
  exports.SP = [" "];
  const VCHAR = [
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126
  ];
  const OBS_TEXT = [
    128,
    129,
    130,
    131,
    132,
    133,
    134,
    135,
    136,
    137,
    138,
    139,
    140,
    141,
    142,
    143,
    144,
    145,
    146,
    147,
    148,
    149,
    150,
    151,
    152,
    153,
    154,
    155,
    156,
    157,
    158,
    159,
    160,
    161,
    162,
    163,
    164,
    165,
    166,
    167,
    168,
    169,
    170,
    171,
    172,
    173,
    174,
    175,
    176,
    177,
    178,
    179,
    180,
    181,
    182,
    183,
    184,
    185,
    186,
    187,
    188,
    189,
    190,
    191,
    192,
    193,
    194,
    195,
    196,
    197,
    198,
    199,
    200,
    201,
    202,
    203,
    204,
    205,
    206,
    207,
    208,
    209,
    210,
    211,
    212,
    213,
    214,
    215,
    216,
    217,
    218,
    219,
    220,
    221,
    222,
    223,
    224,
    225,
    226,
    227,
    228,
    229,
    230,
    231,
    232,
    233,
    234,
    235,
    236,
    237,
    238,
    239,
    240,
    241,
    242,
    243,
    244,
    245,
    246,
    247,
    248,
    249,
    250,
    251,
    252,
    253,
    254,
    255
  ];
  exports.HTAB_SP_VCHAR_OBS_TEXT = [
    ...exports.HTAB,
    ...exports.SP,
    ...VCHAR,
    ...OBS_TEXT
  ];
  exports.HEADER_CHARS = exports.HTAB_SP_VCHAR_OBS_TEXT;
  exports.RELAXED_HEADER_CHARS = [...[
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    11,
    12,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    127
  ], ...exports.HEADER_CHARS];
  exports.CONNECTION_TOKEN_CHARS = [
    ...exports.HTAB,
    ...exports.SP,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126,
    ...OBS_TEXT
  ];
  exports.QDTEXT = [
    ...exports.HTAB,
    ...exports.SP,
    33,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    93,
    94,
    95,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    111,
    112,
    113,
    114,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    123,
    124,
    125,
    126,
    ...OBS_TEXT
  ];
  exports.MAJOR = exports.NUM_MAP;
  exports.MINOR = exports.MAJOR;
  exports.SPECIAL_HEADERS = {
    "connection": exports.HEADER_STATE.CONNECTION,
    "content-length": exports.HEADER_STATE.CONTENT_LENGTH,
    "proxy-connection": exports.HEADER_STATE.CONNECTION,
    "transfer-encoding": exports.HEADER_STATE.TRANSFER_ENCODING,
    "upgrade": exports.HEADER_STATE.UPGRADE
  };
  exports.default = {
    ERROR: exports.ERROR,
    TYPE: exports.TYPE,
    FLAGS: exports.FLAGS,
    LENIENT_FLAGS: exports.LENIENT_FLAGS,
    STATUSES: exports.STATUSES,
    FINISH: exports.FINISH,
    HEADER_STATE: exports.HEADER_STATE,
    ALPHA: exports.ALPHA,
    NUM_MAP: exports.NUM_MAP,
    HEX_MAP: exports.HEX_MAP,
    DIGIT: exports.DIGIT,
    ALPHANUM: exports.ALPHANUM,
    MARK: exports.MARK,
    USERINFO_CHARS: exports.USERINFO_CHARS,
    URL_CHAR: exports.URL_CHAR,
    HEX: exports.HEX,
    TOKEN: exports.TOKEN,
    HEADER_CHARS: exports.HEADER_CHARS,
    RELAXED_HEADER_CHARS: exports.RELAXED_HEADER_CHARS,
    CONNECTION_TOKEN_CHARS: exports.CONNECTION_TOKEN_CHARS,
    QDTEXT: exports.QDTEXT,
    HTAB_SP_VCHAR_OBS_TEXT: exports.HTAB_SP_VCHAR_OBS_TEXT,
    MAJOR: exports.MAJOR,
    MINOR: exports.MINOR,
    SPECIAL_HEADERS: exports.SPECIAL_HEADERS,
    METHODS: exports.METHODS,
    METHODS_HTTP: exports.METHODS_HTTP,
    METHODS_HTTP1_HEAD: exports.METHODS_HTTP1_HEAD,
    METHODS_HTTP1: exports.METHODS_HTTP1,
    METHODS_HTTP2: exports.METHODS_HTTP2,
    METHODS_ICECAST: exports.METHODS_ICECAST,
    METHODS_RTSP: exports.METHODS_RTSP
  };
})))(), 1);
var KIND_REQUEST = import_constants.TYPE.REQUEST;
import_constants.TYPE.RESPONSE;
var kPointer = /* @__PURE__ */ Symbol("kPtr");
var kUrl2 = /* @__PURE__ */ Symbol("kUrl");
var kStatusMessage = /* @__PURE__ */ Symbol("kStatusMessage");
var kHeadersFields = /* @__PURE__ */ Symbol("kHeadersFields");
var kHeadersValues = /* @__PURE__ */ Symbol("kHeadersValues");
var kLastHeaderCallback = /* @__PURE__ */ Symbol("kLastHeaderCallback");
var kCallbacks = /* @__PURE__ */ Symbol("kCallbacks");
var kType = /* @__PURE__ */ Symbol("kType");
var HEADER_CB_NONE = 0;
var HEADER_CB_FIELD = 1;
var HEADER_CB_VALUE = 2;
var parsersMap = /* @__PURE__ */ new Map();
var methodNames = Object.fromEntries(Object.entries(import_constants.METHODS).map(([name, num]) => [num, name]));
function readStringFrom(pointer, length) {
  return Buffer.from(llhttp_memory.buffer, pointer, length).toString("latin1");
}
var wasmBaseUrl = import.meta.url;
var llhttpModule = new WebAssembly.Module(fs.readFileSync(new URL("./llhttp/llhttp.wasm", wasmBaseUrl)));
var llhttpInstance = new WebAssembly.Instance(llhttpModule, { env: {
  wasm_on_message_begin(parserPointer) {
    const parser = parsersMap.get(parserPointer);
    parser[kUrl2] = "";
    parser[kStatusMessage] = "";
    parser[kHeadersFields] = [];
    parser[kHeadersValues] = [];
    parser[kLastHeaderCallback] = HEADER_CB_NONE;
    return parser[kCallbacks].onMessageBegin?.() ?? 0;
  },
  wasm_on_url(parserPointer, at, length) {
    parsersMap.get(parserPointer)[kUrl2] = readStringFrom(at, length);
    return 0;
  },
  wasm_on_status(parserPointer, at, length) {
    parsersMap.get(parserPointer)[kStatusMessage] = readStringFrom(at, length);
    return 0;
  },
  wasm_on_header_field(parserPointer, at, length) {
    const parser = parsersMap.get(parserPointer);
    const chunk = readStringFrom(at, length);
    const fields = parser[kHeadersFields];
    if (parser[kLastHeaderCallback] === HEADER_CB_FIELD) fields[fields.length - 1] += chunk;
    else {
      fields.push(chunk);
      parser[kLastHeaderCallback] = HEADER_CB_FIELD;
    }
    return 0;
  },
  wasm_on_header_value(parserPointer, at, length) {
    const parser = parsersMap.get(parserPointer);
    const chunk = readStringFrom(at, length);
    const values = parser[kHeadersValues];
    if (parser[kLastHeaderCallback] === HEADER_CB_VALUE) values[values.length - 1] += chunk;
    else {
      values.push(chunk);
      parser[kLastHeaderCallback] = HEADER_CB_VALUE;
    }
    return 0;
  },
  wasm_on_headers_complete(parserPointer, statusCode, rawUpgrade, rawShouldKeepAlive) {
    const parser = parsersMap.get(parserPointer);
    const versionMajor = llhttp_get_version_major(parserPointer);
    const versionMinor = llhttp_get_version_minor(parserPointer);
    const rawHeaders = [];
    const upgrade = rawUpgrade === 1;
    const shouldKeepAlive = rawShouldKeepAlive === 1;
    for (let c = 0; c < parser[kHeadersFields].length; c++) rawHeaders.push(parser[kHeadersFields][c], parser[kHeadersValues][c]);
    if (parser[kType] === KIND_REQUEST) {
      const method = methodNames[llhttp_get_method(parserPointer)];
      const url = parser[kUrl2];
      return parser[kCallbacks].onHeadersComplete?.({
        versionMajor,
        versionMinor,
        rawHeaders,
        method,
        url,
        upgrade,
        shouldKeepAlive
      }) ?? 0;
    } else {
      const statusCode2 = llhttp_get_status_code(parserPointer);
      const statusMessage = parser[kStatusMessage];
      return parser[kCallbacks].onHeadersComplete?.({
        versionMajor,
        versionMinor,
        rawHeaders,
        statusCode: statusCode2,
        statusMessage,
        upgrade,
        shouldKeepAlive
      }) ?? 0;
    }
  },
  wasm_on_body(parserPointer, at, length) {
    const parser = parsersMap.get(parserPointer);
    const body = Buffer.from(new Uint8Array(llhttp_memory.buffer, at, length));
    return parser[kCallbacks].onBody?.(body) ?? 0;
  },
  wasm_on_message_complete(parserPointer) {
    return parsersMap.get(parserPointer)[kCallbacks].onMessageComplete?.() ?? 0;
  }
} });
var llhttp_memory = llhttpInstance.exports.memory;
var llhttp_alloc = llhttpInstance.exports.llhttp_alloc;
var llhttp_malloc = llhttpInstance.exports.malloc;
var llhttp_execute = llhttpInstance.exports.llhttp_execute;
llhttpInstance.exports.llhttp_get_type;
llhttpInstance.exports.llhttp_get_upgrade;
llhttpInstance.exports.llhttp_should_keep_alive;
var llhttp_get_method = llhttpInstance.exports.llhttp_get_method;
var llhttp_get_status_code = llhttpInstance.exports.llhttp_get_status_code;
var llhttp_get_version_minor = llhttpInstance.exports.llhttp_get_http_minor;
var llhttp_get_version_major = llhttpInstance.exports.llhttp_get_http_major;
var llhttp_get_error_reason = llhttpInstance.exports.llhttp_get_error_reason;
var llhttp_get_error_pos = llhttpInstance.exports.llhttp_get_error_pos;
var llhttp_free = llhttpInstance.exports.free;
var initialize = llhttpInstance.exports._initialize;
initialize();
var HttpParser = class {
  constructor(type, callbacks) {
    this[kUrl2] = "";
    this[kStatusMessage] = "";
    this[kHeadersFields] = [];
    this[kHeadersValues] = [];
    this[kLastHeaderCallback] = HEADER_CB_NONE;
    this[kType] = type;
    this[kCallbacks] = callbacks;
    const parserPointer = llhttp_alloc(type);
    if (parserPointer === 0) throw new Error("Failed to allocate llhttp parser");
    this[kPointer] = parserPointer;
    parsersMap.set(this[kPointer], this);
  }
  destroy() {
    if (this[kPointer] === 0) return;
    parsersMap.delete(this[kPointer]);
    llhttp_free(this[kPointer]);
    this[kPointer] = 0;
  }
  execute(data) {
    const pointer = llhttp_malloc(data.byteLength);
    if (pointer === 0) throw new Error("Failed to allocate llhttp input buffer");
    let ret;
    try {
      new Uint8Array(llhttp_memory.buffer).set(data, pointer);
      ret = llhttp_execute(this[kPointer], pointer, data.byteLength);
    } catch (error) {
      llhttp_free(pointer);
      throw error;
    }
    if (ret === import_constants.ERROR.PAUSED_UPGRADE) {
      const consumed = llhttp_get_error_pos(this[kPointer]) - pointer;
      llhttp_free(pointer);
      return data.subarray(consumed);
    }
    llhttp_free(pointer);
    this.#checkError(ret);
    return null;
  }
  #checkError(errorCode) {
    if (errorCode === import_constants.ERROR.OK) return;
    const errorPointer = llhttp_get_error_reason(this[kPointer]);
    const length = new Uint8Array(llhttp_memory.buffer).indexOf(0, errorPointer) - errorPointer;
    const error = new Error(readStringFrom(errorPointer, length));
    if (this[kCallbacks].onError) {
      this[kCallbacks].onError(error);
      return;
    }
    throw error;
  }
};
var HttpRequestParser = class extends HttpParser {
  #requestBodyStream;
  #upgrade = false;
  constructor(options) {
    super(1, {
      onError: options.onError,
      onHeadersComplete: ({ rawHeaders, method, url: path, upgrade }) => {
        this.#upgrade = upgrade;
        const finalMethod = (method || options.connectionOptions.method || "GET").toUpperCase();
        const url = new URL(finalMethod === "CONNECT" ? `/${path}` : path || "", options.connectionOptions.url);
        const headers = FetchResponse.parseRawHeaders([...rawHeaders]);
        if (url.username || url.password) {
          if (!headers.has("authorization")) {
            const credentials = Buffer.from(`${url.username}:${url.password}`).toString("base64");
            headers.set("authorization", `Basic ${credentials}`);
          }
          url.username = "";
          url.password = "";
        }
        this.#requestBodyStream = new Readable({
          /**
          * @note Provide the `read()` method so a `Readable` could be
          * used as the actual request body (the stream calls "read()").
          */
          read: () => {
          }
        });
        const abortController = new AbortController();
        const request = new FetchRequest(url, {
          method: finalMethod,
          headers,
          credentials: "same-origin",
          body: Readable.toWeb(this.#requestBodyStream),
          signal: abortController.signal
        });
        options.onRequest(request, abortController);
      },
      onBody: (chunk) => {
        invariant(this.#requestBodyStream, "Failed to write to a request stream: stream does not exist. This is likely an issue with the library. Please report it on GitHub.");
        this.#requestBodyStream.push(chunk);
      },
      onMessageComplete: () => {
        this.#requestBodyStream?.push(null);
        this.#requestBodyStream = void 0;
        if (!this.#upgrade) options.onMessageComplete?.();
      }
    });
  }
  free(error) {
    this.destroy();
    this.#requestBodyStream?.destroy(error);
    this.#requestBodyStream = void 0;
  }
};
var HttpResponseParser = class extends HttpParser {
  #responseBodyStream;
  #status = 0;
  constructor(options) {
    super(2, {
      onError: options.onError,
      onHeadersComplete: ({ rawHeaders, statusCode: status, statusMessage: statusText }) => {
        this.#status = status;
        const headers = FetchResponse.parseRawHeaders([...rawHeaders]);
        const isTunnelEstablished = options.method === "CONNECT" && status >= 200 && status < 300;
        const response = new FetchResponse(FetchResponse.isResponseWithBody(status) && !isTunnelEstablished ? Readable.toWeb(this.#responseBodyStream = new Readable({ read() {
        } })) : null, {
          status,
          statusText,
          headers
        });
        options.onResponse(response);
        if (isTunnelEstablished) return 2;
      },
      onBody: (chunk) => {
        invariant(this.#responseBodyStream, "Failed to read from a response stream: stream does not exist. This is likely an issue with the library. Please report it on GitHub.");
        this.#responseBodyStream.push(chunk);
      },
      onMessageComplete: () => {
        this.#responseBodyStream?.push(null);
        this.#responseBodyStream = null;
        options.onMessageComplete?.(this.#status);
      }
    });
  }
  free(error) {
    this.destroy();
    if (error) this.#responseBodyStream?.destroy(error);
    this.#responseBodyStream = null;
  }
};
function isNodeLikeError(error) {
  if (error == null) return false;
  if (!(error instanceof Error)) return false;
  return "code" in error && "errno" in error;
}
async function handleRequest(options) {
  if (options.logger?.isEnabled("default")) formatRequest(options.request).then((message) => {
    options.logger?.info("[%s] %s", options.requestId, message);
  });
  const handleResponse = async (response) => {
    if (response instanceof Error) {
      await options.controller.errorWith(response);
      return true;
    }
    if (isResponseError(response)) {
      await options.controller.respondWith(response);
      return true;
    }
    if (isResponseLike(response)) {
      await options.controller.respondWith(response);
      return true;
    }
    if (isObject(response)) {
      await options.controller.errorWith(response);
      return true;
    }
    return false;
  };
  const handleResponseError = async (error) => {
    if (error instanceof InterceptorError) throw resultError;
    if (isNodeLikeError(error)) {
      await options.controller.errorWith(error);
      return true;
    }
    if (error instanceof Response) return await handleResponse(error);
    return false;
  };
  const requestAbortPromise = Promise.withResolvers();
  let requestAbortReason;
  let isRequestAborted = false;
  const onAbort = () => {
    isRequestAborted = true;
    requestAbortReason = options.request.signal?.reason;
    requestAbortPromise.reject(requestAbortReason);
  };
  if (options.request.signal) {
    if (options.request.signal.aborted) {
      await options.controller.errorWith(options.request.signal.reason);
      return;
    }
    options.request.signal.addEventListener("abort", onAbort, { once: true });
  }
  const [resultError] = await until(async () => {
    const requestEvent = new HttpRequestEvent({
      initiator: options.initiator,
      requestId: options.requestId,
      request: options.request,
      controller: options.controller
    });
    const requestListenersPromise = options.emitter.emitAsPromise(requestEvent);
    await Promise.race([
      requestAbortPromise.promise,
      requestListenersPromise,
      options.controller.handled
    ]);
    if (requestEvent.request !== options.request) options.request = requestEvent.request;
  });
  options.request.signal?.removeEventListener("abort", onAbort);
  if (isRequestAborted) {
    await options.controller.errorWith(requestAbortReason);
    return;
  }
  if (resultError) {
    if (await handleResponseError(resultError)) return;
    if (options.emitter.listenerCount("unhandledException") > 0) {
      const unhandledExceptionController = new RequestController(options.request, {
        /**
        * @note Intentionally empty passthrough handle.
        * This controller is created within another controller and we only need
        * to know if `unhandledException` listeners handled the request.
        */
        passthrough() {
        },
        async respondWith(response) {
          await handleResponse(response);
        },
        async errorWith(reason) {
          await options.controller.errorWith(reason);
        }
      });
      await options.emitter.emitAsPromise(new UnhandledHttpException({
        initiator: options.initiator,
        error: resultError,
        request: options.request,
        requestId: options.requestId,
        controller: unhandledExceptionController
      }));
      if (unhandledExceptionController.readyState !== RequestController.PENDING) return;
    }
    await options.controller.respondWith(createServerErrorResponse(resultError));
    return;
  }
  if (options.controller.readyState === RequestController.PENDING) return await options.controller.passthrough();
  return options.controller.handled;
}
function cloneResponse(response) {
  const clone = FetchResponse.clone(response);
  if (!response.body || !clone.body) return [response, clone];
  const observer = wrapResponse(clone);
  return [wrapResponse(response, observer.cancel).response, observer.response];
}
function wrapResponse(response, onCancel) {
  const body = response.body;
  const reader = body.getReader();
  const cancel = (reason) => {
    return body.locked ? reader.cancel(reason) : body.cancel(reason);
  };
  const stream = new ReadableStream({
    async pull(controller) {
      try {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          reader.releaseLock();
          return;
        }
        controller.enqueue(value);
      } catch (error) {
        controller.error(error);
        reader.releaseLock();
      }
    },
    async cancel(reason) {
      try {
        const cancellation = cancel(reason);
        if (onCancel) await Promise.all([cancellation, onCancel(reason)]);
        else cancellation.catch(() => {
        });
      } finally {
        reader.releaseLock();
      }
    }
  }, { highWaterMark: 0 });
  const wrappedResponse = new FetchResponse(stream, response);
  copyRawHeaders(response.headers, wrappedResponse.headers);
  Object.defineProperties(wrappedResponse, {
    type: { value: response.type },
    redirected: { value: response.redirected }
  });
  return {
    response: wrappedResponse,
    cancel
  };
}
var httpLogger = createLogger("http-request");
var NodeHttpRequestSource = class extends Interceptor {
  static {
    this.symbol = /* @__PURE__ */ Symbol.for("node-http-request-source");
  }
  predicate() {
    return true;
  }
  setup() {
    const socketInterceptor = Interceptor.singleton(SocketInterceptor);
    socketInterceptor.apply(this);
    this.subscriptions.push(() => {
      socketInterceptor.dispose(this);
    });
    this.subscriptions.push(recordRawFetchHeaders());
    const controller = new AbortController();
    this.subscriptions.push(() => controller.abort());
    const idleSocketDisposals = /* @__PURE__ */ new Set();
    this.subscriptions.push(() => {
      for (const destroyIdleSocket of idleSocketDisposals) destroyIdleSocket();
      idleSocketDisposals.clear();
    });
    socketInterceptor.on("connection", ({ connectionOptions, socket, controller: socketController }) => {
      let isHttpConnection;
      let requestParser;
      let tunnelUrl;
      let abortPendingRequest;
      let pendingRequestController;
      let hasActiveExchange = false;
      const destroyIdleSocket = () => {
        if (!hasActiveExchange && socketController.readyState !== SocketController.PASSTHROUGH) socket.destroy();
      };
      idleSocketDisposals.add(destroyIdleSocket);
      socket.once("close", () => {
        idleSocketDisposals.delete(destroyIdleSocket);
      });
      const shouldPassthrough = () => {
        return socketController.readyState === SocketController.PENDING && !socket.destroyed;
      };
      const passthroughNonHttp = () => {
        setImmediate(() => {
          if (shouldPassthrough()) socketController.passthrough();
        });
      };
      const stopParsingRequests = (error) => {
        httpLogger.verbose("stopping HTTP request parsing: %o", error);
        isHttpConnection = false;
        if (pendingRequestController?.readyState === RequestController.PENDING) pendingRequestController.passthrough();
        else passthroughNonHttp();
        requestParser?.free(error);
      };
      const connectionRequestContext = requestContext.getStore();
      const rawSocket = socketController[kRawSocket];
      const realSocketDestroy = rawSocket._destroy.bind(rawSocket);
      rawSocket._destroy = (error, callback) => {
        abortPendingRequest?.();
        realSocketDestroy(error, callback);
      };
      const executeRequestParser = (parser, chunk) => {
        if (parser.execute(chunk) !== null) {
          socket.removeListener("data", onRequestData);
          parser.free();
          requestParser = void 0;
        }
      };
      const onRequestData = (chunk) => {
        hasActiveExchange = true;
        if (isHttpConnection === false) {
          passthroughNonHttp();
          return;
        }
        if (requestParser) {
          executeRequestParser(requestParser, toBuffer(chunk));
          return;
        }
        const httpMessage = chunk.toString();
        const httpMethod = httpMessage.split(" ")[0] || "";
        if (!METHODS.includes(httpMethod.toUpperCase())) {
          isHttpConnection = false;
          passthroughNonHttp();
          return;
        }
        isHttpConnection = true;
        const baseUrl = tunnelUrl ?? connectionOptionsToUrl(connectionOptions, socket);
        httpLogger.verbose("handling http message %o", {
          httpMessage,
          httpMethod,
          baseUrl
        });
        const requestContextValue = requestContext.getStore() ?? connectionRequestContext;
        const initiator = requestContextValue?.initiator || socket;
        requestParser = new HttpRequestParser({
          onError: stopParsingRequests,
          connectionOptions: {
            method: httpMethod,
            url: baseUrl
          },
          /**
          * @note The message boundary ends the current exchange.
          * Schedule the controller reset so the next write on this
          * (kept-alive) socket opens a new exchange and buffers for
          * its own verdict instead of following the settled one
          * (e.g. leaking a mocked request to the server of a
          * previously passed-through exchange).
          */
          onMessageComplete: () => {
            socketController.scheduleReset();
          },
          onRequest: async (parsedRequest, requestAbortController) => {
            const request = requestContextValue?.transformRequest?.(parsedRequest) ?? parsedRequest;
            if (socketController["readyState"] !== SocketController.PENDING) socketController.reset();
            const requestId = createRequestId();
            const requestLogger = requestContextValue?.logger ?? httpLogger;
            httpLogger.verbose("received a parsed HTTP request %o", {
              method: request.method,
              url: request.url
            });
            const requestController = new RequestController(request, {
              respondWith: async (rawResponse) => {
                httpLogger.verbose("respondWith() %o", {
                  status: rawResponse.status,
                  statusText: rawResponse.statusText,
                  hasBody: rawResponse.body != null
                });
                if (socket.destroyed) return;
                socketController.claim();
                const originalResponse = FetchResponse.from(rawResponse, { url: request.url });
                const [response, responseClone] = !isResponseError(originalResponse) && this.emitter.listenerCount("response") > 0 ? cloneResponse(originalResponse) : [originalResponse, null];
                const respond = async () => {
                  if (request.method === "CONNECT" && response.ok) enterTunnel(request.url);
                  try {
                    await this.respondWith({
                      socket: socketController[kRawSocket],
                      request: context.request,
                      response,
                      connectionRequestContext
                    });
                  } finally {
                    hasActiveExchange = false;
                  }
                  if (controller.signal.aborted) socket.end();
                };
                if (responseClone) await this.emitter.emitAsPromise(new HttpResponseEvent({
                  initiator,
                  requestId,
                  request: context.request,
                  response: responseClone,
                  responseType: "mock"
                }));
                if (socket.connecting) socket.once("connect", respond);
                else
                  await respond();
              },
              errorWith: (reason) => {
                if (reason instanceof Error) socket.destroy(reason);
              },
              passthrough: () => {
                const realSocket = socketController.passthrough(isHttpConnection === false ? void 0 : this.#modifyHttpHeaders(context.request));
                if (isHttpConnection === false) return;
                const hasResponseListeners = this.emitter.listenerCount("response") > 0;
                if (!hasResponseListeners && request.method !== "CONNECT") return;
                if (hasResponseListeners) {
                  httpLogger.verbose('found "response" listener, corking socket reads');
                  socketController.corkReads();
                }
                let responseParserDisposed = false;
                let responseComplete = false;
                let hasFinalResponse = false;
                const responseParser = new HttpResponseParser({
                  method: request.method,
                  onError: (error) => {
                    disposeResponseParser(error);
                    socketController.uncorkReads();
                  },
                  onMessageComplete: (status) => {
                    responseComplete = status >= 200 || status === 101;
                  },
                  onResponse: async (response) => {
                    hasFinalResponse = response.status >= 200 || response.status === 101;
                    httpLogger.verbose("HTTP response parser parsed: %d %s", response.status, response.statusText);
                    if (request.method === "CONNECT" && response.ok) enterTunnel(request.url);
                    if (!hasResponseListeners) return;
                    if (isResponseError(response)) {
                      httpLogger.verbose("response is an error response, uncorking socket reads...");
                      socketController.uncorkReads();
                      return;
                    }
                    FetchResponse.setUrl(request.url, response);
                    try {
                      httpLogger.verbose('emitting "response" event');
                      await this.emitter.emitAsPromise(new HttpResponseEvent({
                        initiator,
                        requestId,
                        request: context.request,
                        response,
                        responseType: "original"
                      }));
                    } finally {
                      httpLogger.verbose("uncorking socket reads");
                      socketController.uncorkReads();
                      if (!responseParserDisposed && response.status < 200 && response.status !== 101) socketController.corkReads();
                    }
                  }
                });
                const onResponseData = (chunk2) => {
                  responseParser.execute(chunk2);
                  if (responseComplete) disposeResponseParser();
                };
                const onResponseEnd = () => {
                  disposeResponseParser();
                  if (!hasFinalResponse) socketController.uncorkReads();
                };
                const disposeResponseParser = (error) => {
                  responseParserDisposed = true;
                  realSocket.removeListener("data", onResponseData);
                  realSocket.removeListener("end", onResponseEnd);
                  realSocket.removeListener("close", onResponseEnd);
                  responseParser.free(error);
                };
                realSocket.on("data", onResponseData).once("end", onResponseEnd).once("close", onResponseEnd);
              }
            }, {
              logger: requestLogger,
              requestId
            });
            invariant(socketController["readyState"] === SocketController.PENDING, "CANNOT HANDLE ALREADY HANDLED REQUEST", request.method, request.url, socketController["readyState"]);
            const context = {
              initiator,
              requestId,
              request,
              controller: requestController,
              emitter: this.emitter,
              logger: requestLogger
            };
            abortPendingRequest = () => {
              if (requestController.readyState === RequestController.PENDING) requestAbortController.abort();
            };
            pendingRequestController = requestController;
            try {
              await handleRequest(context);
            } finally {
              pendingRequestController = void 0;
              abortPendingRequest = void 0;
            }
          }
        });
        executeRequestParser(requestParser, toBuffer(chunk));
      };
      const enterTunnel = (authority) => {
        tunnelUrl = new URL(`http://${authority}`);
        isHttpConnection = void 0;
        socketController.retarget({
          host: tunnelUrl.hostname,
          port: Number(tunnelUrl.port) || 80,
          path: null
        });
        socket.on("data", onRequestData);
      };
      socket.on("data", onRequestData);
      socket.on("close", () => requestParser?.free());
      const onClientRead = (event) => {
        if (event !== "data" && event !== "readable") return;
        rawSocket.removeListener("newListener", onClientRead);
        setImmediate(() => {
          if (isHttpConnection === void 0 && shouldPassthrough()) socketController.passthrough();
        });
      };
      rawSocket.on("newListener", onClientRead);
      if (rawSocket.listenerCount("data") + rawSocket.listenerCount("readable") > 0) onClientRead("data");
    }, { signal: controller.signal });
  }
  async respondWith(args) {
    const { socket, request, response, connectionRequestContext } = args;
    if (socket.destroyed) return;
    if (isResponseError(response)) {
      socket.destroy(Object.defineProperty(/* @__PURE__ */ new TypeError("Network error"), kErrorResponse, {
        value: response,
        enumerable: false
      }));
      return;
    }
    invariant(!socket.connecting, 'Failed to mock a response for "%s %s": socket has not connected', request.method, request.url);
    const incomingMessage = new IncomingMessage(socket);
    incomingMessage.method = request.method;
    const serverResponse = new ServerResponse(incomingMessage);
    const responseSocket = new net2.Socket();
    responseSocket._writeGeneric = (writev, data, encoding, callback) => {
      unwrapPendingData(data, (chunk, encoding2) => {
        socket.push(toBuffer(chunk), encoding2);
      });
      callback?.();
    };
    responseSocket._destroy = (error, callback) => {
      if (error) socket.destroy();
      callback(null);
    };
    responseSocket.on("drain", () => serverResponse.emit("drain"));
    serverResponse.assignSocket(responseSocket);
    serverResponse.removeHeader("connection");
    serverResponse.removeHeader("date");
    const rawResponseHeaders = getRawFetchHeaders(response.headers);
    serverResponse.writeHead(response.status, response.statusText || STATUS_CODES[response.status], rawResponseHeaders);
    socket._destroy = function(error, callback) {
      if (error)
        queueMicrotask(() => this.emit("error", error));
      callback(null);
      const emitClose = () => this.emit("close", error != null);
      process.nextTick(() => {
        if (connectionRequestContext) requestContext.run(connectionRequestContext, emitClose);
        else emitClose();
      });
    };
    if (response.body) {
      const reader = response.body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            serverResponse.end();
            break;
          }
          if (!serverResponse.write(value)) await new Promise((resolve2) => {
            serverResponse.once("drain", resolve2);
          });
        }
      } catch {
        await new Promise((resolve2) => process.nextTick(resolve2));
        socket.destroy();
        return;
      }
    } else serverResponse.end();
    const isSelfDelimitingResponse = request.method === "HEAD" || response.headers.has("content-length") || response.headers.has("transfer-encoding") || !FetchResponse.isResponseWithBody(response.status);
    if (request.method === "CONNECT" && !response.ok || request.method !== "CONNECT" && !isSelfDelimitingResponse) {
      await new Promise((resolve2) => process.nextTick(resolve2));
      socket.push(null);
    }
  }
  #modifyHttpHeaders(request) {
    const transformRequestMessage = (httpMessage, encoding) => {
      if (encoding === "buffer") return httpMessage;
      const parts = httpMessage.toString(encoding).split("\r\n");
      const headersEndIndex = parts.findIndex((field) => field === "");
      const httpMessageHeaderPairs = parts.slice(1, headersEndIndex);
      const httpMessageRawHeaders = httpMessageHeaderPairs.map((line) => {
        const separatorIndex = line.indexOf(": ");
        return [line.slice(0, separatorIndex), line.slice(separatorIndex + 2)];
      });
      const requestRawHeaders = getRawFetchHeaders(request.headers);
      if (httpMessageRawHeaders.length === requestRawHeaders.length && httpMessageRawHeaders.every((tuple, index) => {
        const requestTuple = requestRawHeaders[index];
        return tuple[0] === requestTuple[0] && tuple[1] === requestTuple[1];
      })) return httpMessage;
      const httpMessageHeaders = FetchResponse.parseRawHeaders(httpMessageHeaderPairs.flatMap((header) => header.split(": ")));
      const visitedHeaders = /* @__PURE__ */ new Set();
      for (const [headerName] of requestRawHeaders) {
        const normalizedHeaderName = headerName.toLowerCase();
        if (visitedHeaders.has(normalizedHeaderName)) continue;
        visitedHeaders.add(normalizedHeaderName);
        const headerValue = request.headers.get(headerName);
        if (headerValue === null) continue;
        httpMessageHeaders.set(headerName, headerValue);
      }
      visitedHeaders.clear();
      const rawHeaderNames = new Set(requestRawHeaders.map(([headerName]) => headerName.toLowerCase()));
      for (const [headerName] of httpMessageRawHeaders) if (!rawHeaderNames.has(headerName.toLowerCase())) httpMessageHeaders.delete(headerName);
      const httpMessageHeadersString = Array.from(httpMessageHeaders).map(([name, value]) => `${name}: ${value}`).join("\r\n");
      parts.splice(1, headersEndIndex - 1, httpMessageHeadersString);
      return parts.join("\r\n");
    };
    return (pendingData, encoding, callback) => {
      if (Array.isArray(pendingData)) pendingData[0].chunk = transformRequestMessage(pendingData[0].chunk, pendingData[0].encoding);
      else pendingData = transformRequestMessage(pendingData, encoding);
      callback(pendingData);
    };
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/interceptors/ClientRequest/index.js
import http2 from "node:http";
import https from "node:https";
var ClientRequestInterceptor = class extends Interceptor {
  static {
    this.symbol = /* @__PURE__ */ Symbol.for("client-request-interceptor");
  }
  predicate() {
    return true;
  }
  setup() {
    const requestSource = Interceptor.singleton(NodeHttpRequestSource);
    const requestLogger = this.logger;
    requestSource.apply(this);
    this.subscriptions.push(() => {
      requestSource.dispose(this);
    });
    this.subscriptions.push(forwardHttpEvents({
      source: requestSource,
      emitter: this.emitter,
      predicate: (initiator) => {
        return initiator instanceof http2.ClientRequest;
      }
    }));
    this.subscriptions.push(patchesRegistry.applyPatch(http2, "ClientRequest", (ClientRequest) => {
      return new Proxy(ClientRequest, { construct(target, args, newTarget) {
        return runInRequestContext(() => {
          return Reflect.construct(target, args, newTarget);
        }, requestLogger);
      } });
    }), patchesRegistry.applyPatch(http2, "get", (httpGet) => {
      return function mockHttpGet(...args) {
        return runInRequestContext(() => {
          return httpGet(...args);
        }, requestLogger);
      };
    }), patchesRegistry.applyPatch(http2, "request", (httpRequest) => {
      return function mockHttpRequest(...args) {
        return runInRequestContext(() => {
          return httpRequest(...args);
        }, requestLogger);
      };
    }), patchesRegistry.applyPatch(https, "get", (httpsGet) => {
      return function mockHttpsGet(...args) {
        return runInRequestContext(() => {
          return httpsGet(...args);
        }, requestLogger);
      };
    }), patchesRegistry.applyPatch(https, "request", (httpsRequest) => {
      return function mockHttpsRequest(...args) {
        return runInRequestContext(() => {
          return httpsRequest(...args);
        }, requestLogger);
      };
    }));
  }
};

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/has-configurable-global-CT6-QYdg.js
function hasConfigurableGlobal(propertyName) {
  const match = getDeepPropertyDescriptor(globalThis, propertyName);
  if (typeof match === "undefined") return false;
  const { descriptor } = match;
  if (typeof descriptor.get === "function" && typeof descriptor.get() === "undefined") return false;
  if (typeof descriptor.get === "undefined" && descriptor.value == null) return false;
  if (typeof descriptor.set === "undefined" && !descriptor.configurable) {
    console.error(`[MSW] Failed to apply interceptor: the global \`${propertyName}\` property is non-configurable. This is likely an issue with your environment. If you are using a framework, please open an issue about this in their repository.`);
    return false;
  }
  return true;
}

// node_modules/.pnpm/@mswjs+interceptors@0.45.7/node_modules/@mswjs/interceptors/lib/node/interceptors/fetch/node.js
var FetchInterceptor = class extends Interceptor {
  static {
    this.symbol = /* @__PURE__ */ Symbol.for("fetch-interceptor");
  }
  predicate() {
    return hasConfigurableGlobal("fetch");
  }
  setup() {
    const requestSource = Interceptor.singleton(NodeHttpRequestSource);
    requestSource.apply(this);
    this.subscriptions.push(() => {
      requestSource.dispose(this);
    });
    this.subscriptions.push(forwardHttpEvents({
      source: requestSource,
      emitter: this.emitter,
      predicate: (initiator) => {
        return initiator instanceof Request;
      },
      responsePredicate: (event) => {
        return event.response.status >= 200;
      }
    }));
    this.subscriptions.push(patchesRegistry.applyPatch(globalThis, "fetch", (realFetch) => {
      return (input, init) => {
        const resolvedInput = typeof input === "string" && typeof location !== "undefined" && !URL.canParse(input) ? new URL(input, location.href) : input;
        const request = new Request(resolvedInput, init);
        return requestContext.run({
          initiator: request,
          logger: this.logger
        }, () => {
          return realFetch(request).catch((error) => {
            if (error instanceof TypeError) {
              const errorResponse = getErrorResponse(error.cause);
              if (errorResponse) error.cause = errorResponse;
            }
            throw error;
          });
        });
      };
    }));
  }
};

// src/agent/interception.ts
import { syncBuiltinESMExports } from "node:module";
var createInterception = (emit, log, captureBodies) => {
  const realFetch = globalThis.fetch.bind(globalThis);
  const engine = createEngine({ realFetch, emit, log, captureBodies });
  const interceptor = new BatchInterceptor({
    name: "reqmon-agent",
    interceptors: [new ClientRequestInterceptor(), new FetchInterceptor()]
  });
  interceptor.on("request", engine.onRequest);
  interceptor.on("response", engine.onResponse);
  interceptor.apply();
  syncBuiltinESMExports();
  return {
    engine,
    realFetch,
    dispose: () => {
      interceptor.dispose();
      syncBuiltinESMExports();
    }
  };
};

// src/agent/ruleStore.ts
import { readFileSync as readFileSync2, renameSync, unwatchFile as unwatchFile2, watchFile as watchFile2, writeFileSync as writeFileSync2 } from "node:fs";

// src/shared/importExport.ts
var EXPORT_FORMAT = "reqmon-rules";

// src/agent/ruleStore.ts
var parseRuleFile = (text) => {
  const json = JSON.parse(text);
  if (Array.isArray(json)) return { rules: json, settings: DEFAULT_SETTINGS };
  const data = json;
  if (!Array.isArray(data.rules)) throw new Error("expected a ReqMon rules export");
  const settings = data.format === EXPORT_FORMAT ? DEFAULT_SETTINGS : { ...DEFAULT_SETTINGS, ...data.settings };
  return { rules: data.rules, settings };
};
var createRuleStore = (file, onChange, log) => {
  let lastText = "";
  const load = () => {
    let text;
    try {
      text = readFileSync2(file, "utf8");
    } catch {
      return;
    }
    if (text === lastText) return;
    lastText = text;
    try {
      onChange(parseRuleFile(text));
    } catch (error) {
      log(`ignoring unreadable rules file ${file}: ${String(error)}`);
    }
  };
  load();
  watchFile2(file, { interval: 300, persistent: false }, load);
  return {
    write: (state) => {
      const tmp = `${file}.${process.pid}.tmp`;
      writeFileSync2(tmp, JSON.stringify({ ...state, updatedAt: Date.now() }), { mode: 384 });
      renameSync(tmp, file);
      load();
    },
    stop: () => unwatchFile2(file, load)
  };
};

// src/agent/index.ts
var startAgent = (options = {}) => {
  const port = options.port ?? 9234;
  const stateDir = options.stateDir ?? join2(tmpdir(), `reqmon-agent-${port}`);
  mkdirSync2(stateDir, { recursive: true, mode: 448 });
  const mode = options.rulesFile ? "file" : "live";
  const rulesFile = options.rulesFile ? resolve(options.rulesFile) : join2(stateDir, "rules.json");
  const log = (line) => {
    if (!options.quiet) process.stdout.write(`\x1B[38;2;255;80;40m[reqmon]\x1B[0m ${line}
`);
  };
  let bridge;
  const interception = createInterception(
    (request) => bridge?.publish(request),
    log,
    () => bridge?.isListening() ?? false
  );
  interception.engine.setRules([], DEFAULT_SETTINGS);
  const store = createRuleStore(rulesFile, (state) => interception.engine.setRules(state.rules, state.settings), log);
  bridge = createBridge({
    port,
    stateDir,
    trustFile: options.trustFile ?? join2(homedir(), ".reqmon", "trusted-extension.json"),
    trustedOrigin: options.trustedOrigin,
    mode,
    rulesFile,
    version: true ? "1.0.0" : "dev",
    realFetch: interception.realFetch,
    onRules: (state) => store.write(state),
    log
  });
  return {
    port,
    rulesFile,
    engine: interception.engine,
    isHub: () => bridge.isHub(),
    stop: async () => {
      store.stop();
      await bridge.stop();
      interception.dispose();
    }
  };
};

// src/agent/register.ts
var KEY = /* @__PURE__ */ Symbol.for("reqmon.agent");
var scope = globalThis;
if (!scope[KEY] && process.env.REQMON_DISABLE !== "1") {
  scope[KEY] = startAgent({
    port: Number(process.env.REQMON_PORT) || void 0,
    rulesFile: process.env.REQMON_RULES || void 0,
    stateDir: process.env.REQMON_STATE_DIR || void 0,
    trustFile: process.env.REQMON_TRUST_FILE || void 0,
    trustedOrigin: process.env.REQMON_TRUSTED_ORIGIN || void 0,
    quiet: process.env.REQMON_QUIET === "1"
  });
}
