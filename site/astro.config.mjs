import { defineConfig } from 'astro/config';

// Deployment target: memory.mabus.ai via Caddy → k8s nginx pod (hostPort 3403)
// See site/k8s/memory-website.yaml for the deployment manifest.
export default defineConfig({
  compressHTML: true, // keep the spaces between inline elements as they were before Astro 7
  site: 'https://memory.mabus.ai',
});
