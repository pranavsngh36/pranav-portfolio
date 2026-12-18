export const githubUser="pranavsngh36";
export type Repo={name:string;description:string|null;url:string;language:string|null;stars:number;updatedAt:string};
export type Activity={id:string;type:string;repo:string;date:string};
export type GithubSnapshot={profile:{login:string;publicRepos:number;followers:number;url:string};repos:Repo[];activity:Activity[];activityDays:{date:string;count:number}[];fetchedAt:string};
export type GithubResponse={status:"live"|"cached"|"stale";data:GithubSnapshot}|{status:"unavailable";message:string};
