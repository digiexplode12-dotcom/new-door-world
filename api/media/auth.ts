import { handleMediaAuth, type MinimalApiReq, type MinimalApiRes } from '../../server/mediaHandlers.ts';

export default async function handler(req: MinimalApiReq, res: MinimalApiRes): Promise<void> {
  await handleMediaAuth(req, res);
}
