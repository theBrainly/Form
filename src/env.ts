
const requiredEnvVars = [
    'MONGODB_URI',
    'JWT_SECRET',
];

export function validateEnv() {
    const missingVars = requiredEnvVars.filter(
        (envVar) => !process.env[envVar]
    );

    if (missingVars.length > 0) {
        throw new Error(
            `Missing required environment variables: ${missingVars.join(', ')}`
        );
    }
}

// Run validation immediately (or call this in your instrumentation.ts or db connection)
// For now, we'll verify it when DB connects or when convenient.
