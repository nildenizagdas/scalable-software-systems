# PP3S - Quiz Qualle

## Run the Project
After cloning this repository to your machine follow along:

#### 1. Environment variables
Create a `.env` file in the `server/` folder with following contents

```
ACCESS_TOKEN_SECRET="<generated_hash_1>"
REFRESH_TOKEN_SECRET="<generated_hash_2>"

MONGODB_URL="<your_Mongodburl>"

OPENAI_API_KEY=<your_openAI_api_key>

SERVER_PORT=8080
SERVER_HOST="0.0.0.0"
BASE_URL="0.0.0.0:8080"
```

You can generate an `ACCESS_TOKEN_SECRET` and `REFRESH_TOKEN_SECRET` in the Terminal with the following command:

```bash
openssl rand -hex 32
```

For the `MONGODB_URL` you can quickly set up a Mongo DB Atlas instance [here](https://www.mongodb.com/de-de/cloud/atlas/register) and copy the given connection URL.

Since the Open AI API is not for free for the `OPENAI_API_KEY` you'll need to make an [account at Open AI](https://platform.openai.com/docs/quickstart) and pay approx 0,001€ per query. 

#### 2. Install requirements
In the both the `server/` and the `client/` folder run
```
npm install
```

### 3. Start the development server
Inside of  `server/` run 
```
npm run dev
```

### 4. Visit [http://localhost:8080](http://localhost:8080)
