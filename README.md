# PP3S

## Getting started
> Create a .env file in the server folder with following contents

```
ACCESS_TOKEN_SECRET="<generated_hash>"
REFRESH_TOKEN_SECRET="<generated_hash>"
MONGODB_URL="<your_Mongodburl>"
SERVER_PORT=<Port you want to use>
```

You can generate an ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET in the Terminal with the following command:

```bash
openssl rand -hex 32
```
