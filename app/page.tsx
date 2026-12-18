import { Explore } from "@/components/Explore";
import { Hero } from "@/components/Hero";
import { Metrics } from "@/components/Metrics";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { GithubActivity } from "@/components/GithubActivity";
import { Contact } from "@/components/Contact";

export default function Home(){return <main className="shell" id="main"><Hero/><Metrics/><Projects/><Explore/><Experience/><Education/><Skills/><GithubActivity/><Contact/></main>}
