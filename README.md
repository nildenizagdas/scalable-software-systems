# PP3S - Quiz Qualle

<img src="readme_assets/img3.png" alt="Quiz Qualle Home Screen" width="300"/>
<p></p>

**In-Game Appeareance:**
![Quiz Qualle Play Screen](readme_assets/img1.png)

## Run the Project

Running the Project only works on Linux based OS!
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

> For TU Berlin Scalable Software systems team: Please send us an email and well give you our `.env` file for grading purposes.

#### 2. Install requirements

Version requirements:

npm    > 10.0.0
nodejs > 18.0.0
```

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

![Quiz Qualle Quizlist Screen](readme_assets/img2.png)

## Known issues
- Sometimes the **"Host Live" button doesnt work**. Reloading the page fixes this.
- You **cannot host the game using firefox**
- You **cannot reload the page in the host lobby** screen (where the QR Code is displayed). But everywhere else reloading is supported.
- Sometimes the **game starts and the host screen turns empty**. Then you have to open another lobby and people have to rejoin. But it always works on the 2nd try. ;)
- The **first question is not displayed correctly** for the client. But from then on it works smoothly.

