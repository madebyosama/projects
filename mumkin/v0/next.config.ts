import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

// cacheComponents is off: Payload 3.96's admin isn't built for it. Pages refresh through revalidatePath on CMS edits.
const nextConfig: NextConfig = {
  images: { localPatterns: [{ pathname: '/api/media/file/**' }] },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
