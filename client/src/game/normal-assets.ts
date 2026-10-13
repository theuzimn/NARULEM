/** Original broad-plane normals. The matching albedo keeps the existing texture key. */
export const ENVIRONMENT_NORMAL_KEYS=['rock','ore','crystal','statue','barrel','well','elyra-arch','elyra-totem','elyra-hollow'] as const;
export function environmentTextureUrls(key:string):string|string[]{
 const albedo=`/assets/environment/${key}.png`;
 return (ENVIRONMENT_NORMAL_KEYS as readonly string[]).includes(key)?[albedo,`/assets/environment/normals/${key}.png`]:albedo;
}
