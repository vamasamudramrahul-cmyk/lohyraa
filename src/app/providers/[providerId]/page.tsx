import {ProviderPublicProfile} from "@/components/provider/public-profile";
export default async function ProviderProfilePage({params}:{params:Promise<{providerId:string}>}){const {providerId}=await params;return <ProviderPublicProfile providerId={providerId}/>;}
