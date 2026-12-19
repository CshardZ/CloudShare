import { Pool } from "pg"


const connectionPool = new Pool({
    connectionString: process.env.SUPABASE_POOLER_URI,
    ssl: { // actually TLS, legacy name stuck to support backward compatibility
        rejectUnauthorized: false // setup TLS encryption and not necessary to verify db provider's ca cert
    },
    max: 10, // max connection objects in the pool
    idleTimeoutMillis: 100000, // 10 secs is default: close idle conn objects after 10 secs
})


export default connectionPool;