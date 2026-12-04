# stash-database
React (Vite) + Express + SQLite. Trīs lomas: administrators, noliktavas darbinieks, plauktu kārtotājs.

## Palaišana

```bash 
#terminal 1:
# 1) Server
cd server
cp .env.example .env        # then set a long random JWT_SECRET (min 32 chars)
npm install
npm run seed                # creates 3 test users, prints passwords ONCE
npm run dev                 # http://localhost:3001

#terminal 2:
# 2) Client 
cd client
npm install
npm run dev                 # http://localhost:5173
```

+ admin  username: admin   password: fW66-4YXAlok
+ worker username: darbinieks   password: 06yF-aqieUNK
+ sorter username: kartotajs   password: 6ApVChUpF064

To reset users: delete `server/stash.db` and run `npm run seed` again.
