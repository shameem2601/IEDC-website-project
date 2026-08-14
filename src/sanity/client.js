import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET;

export let client;
export let urlFor;

if (!projectId) {
  console.error(
    'Sanity configuration missing: set VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET in your environment.'
  );

  client = {
    fetch: async () => [],
  };

  urlFor = () => ({
    width: () => ({
      height: () => ({
        url: () => '',
      }),
    }),
  });
} else {
  client = createClient({
    projectId,
    dataset,
    useCdn: false,
    apiVersion: '2026-08-14',
  });

  const builder = imageUrlBuilder(client);

  urlFor = (source) => {
    return builder.image(source);
  };
}
