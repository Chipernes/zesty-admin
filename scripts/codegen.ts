import { spawn } from 'child_process';
import * as dotenv from 'dotenv';

dotenv.config();

const generateZestyTypes = () => {
  const zestyGraphqlUri = process.env.API_ENDPOINT;

  if (!zestyGraphqlUri) {
    console.error('[ZESTY CODEGEN] Missing API_ENDPOINT in env');
    process.exit(1);
  }

  console.log(`[ZESTY CODEGEN] Generating schema from: ${zestyGraphqlUri}`);

  const codegen = spawn('npm run', ['codegen:generate'], { shell: true });

  codegen.stdout.on('data', (data) => {
    process.stdout.write(`[ZESTY CODEGEN]: ${data}`);
  });

  codegen.stderr.on('data', (data) => {
    process.stderr.write(`[ZESTY ERROR]: ${data}`);
  });

  codegen.on('close', (code) => {
    if (code === 0) {
      console.log('[ZESTY CODEGEN] Generation completed successfully.');
    } else {
      console.error(`[ZESTY CODEGEN] Process exited with code ${code}`);
    }
  });
};

generateZestyTypes();
