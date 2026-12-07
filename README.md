# ShopAI

ShopAI is a React Native coursework prototype for an electronics store. It combines a Vietnamese product catalog and a simulated checkout with a Gemini shopping assistant. A NestJS API handles demo accounts and keeps the Gemini key on the server.

## What the demo covers

- Browse, search, and filter a sample electronics catalog.
- Open product details, select items, change quantities, and simulate checkout.
- Register and sign in with a demo account stored in MongoDB. Passwords are stored as salted scrypt hashes.
- Ask the Vietnamese shopping assistant for general electronics advice.

## Architecture

```mermaid
flowchart LR
  Mobile[React Native app] -->|Demo accounts and chat| API[NestJS API]
  API -->|Account profiles| DB[(MongoDB)]
  API -->|Shopping prompts| AI[Gemini API]
```

| Directory | Contents |
| --- | --- |
| [`ShopAIfront/`](ShopAIfront/) | React Native screens, navigation, cart state, and API client |
| [`shop-aiback/`](shop-aiback/) | NestJS API, MongoDB account model, and Gemini integration |

## Run locally

Use Node.js 22.13 or newer on the Node 22 LTS line, a local MongoDB instance, and an Android emulator. The Android project uses JDK 17 and Android SDK Platform 36. The repository also includes an iOS project. [React Native 0.83 environment setup](https://reactnative.dev/docs/0.83/set-up-your-environment).

### 1. Start the API

```sh
cd shop-aiback
npm ci
```

Copy [`.env.example`](shop-aiback/.env.example) to `.env` in the same directory. The example uses a fresh local `shopai_demo` database and binds the API to `127.0.0.1:5000`. Start MongoDB before starting the API. To enable the chat demo, add your Gemini key to `GEMINI_API_KEY` in `.env` and choose a supported `GEMINI_MODEL`. [Gemini models](https://ai.google.dev/gemini-api/docs/models).

```sh
npm run start:dev
```

### 2. Start the mobile app

Open an Android emulator. Run these commands in a new terminal from the repository root.

```sh
cd ShopAIfront
npm ci
npm run android
```

The emulator reaches the development API at `10.0.2.2:5000`. If you change the port or run on a physical phone, update [`src/config.ts`](ShopAIfront/src/config.ts) to match your development setup.

### 3. Try a demo flow

1. Search for a laptop and add an item to the cart.
2. Select a payment option to create a simulated order.
3. Open the account tab and register with test details.
4. With Gemini configured, open the chat button and ask for a laptop suggestion.

## API

| Endpoint | Purpose |
| --- | --- |
| `GET /` | Check that the API is running |
| `POST /users/register` | Create a demo account with a name, email, and password |
| `POST /users/login` | Check demo credentials and return the profile |
| `POST /ai/chat` | Send `{ "prompt": "..." }` and receive `{ "text": "..." }` |

## Checks

Run `npm run build` and `npm test -- --runInBand` from `shop-aiback`. The backend end-to-end check (`npm run test:e2e -- --runInBand`) also requires the MongoDB settings in `.env`. From `ShopAIfront`, run `npx tsc --noEmit` and `npm test -- --runInBand`.

## Prototype scope

Product prices and specs are sample data. The cart, order history, and signed-in state live in the current app session. Checkout simulates payment, and demo sign-in returns a profile without issuing a session token. The API is configured for local development. Use test account details when trying the demo.
