Build the WASM Module

```sh
wasm-pack build --target web
```

then move the `pkg` folder into your Next.js app

```sh
mv wasm/wasm-math/pkg ./src/wasm-math
```