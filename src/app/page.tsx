import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Image src="/huddle-duck.svg" width={78} height={73} alt="" unoptimized />
      <h1>Looking for Huddle Duck?</h1>
      <a className="astra-action" href="https://huddleduck.co.uk" referrerPolicy="no-referrer">
        <span>Visit our website</span>
      </a>
    </main>
  );
}
