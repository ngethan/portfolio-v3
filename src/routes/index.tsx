import { createFileRoute } from "@tanstack/react-router";
import { Image } from "@unpic/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { ContributionGrid } from "../components/projects/ContributionGrid";
import { fetchGitHubData } from "../lib/github";
import { buildSeoTags, siteConfig } from "../site-config";

export const Route = createFileRoute("/")({
	head: () =>
		buildSeoTags({
			title: siteConfig.name,
			description: siteConfig.description,
			path: "/",
		}),
	loader: async () => {
		const data = await fetchGitHubData();
		return { data };
	},
	staleTime: Number.POSITIVE_INFINITY,
	gcTime: Number.POSITIVE_INFINITY,
	component: App,
});

interface PreviewImage {
	src: string;
	alt: string;
	caption?: string;
}

interface PreviewItem {
	key: string;
	images: PreviewImage[];
	description: React.ReactNode;
}

const PREVIEW_ITEMS: PreviewItem[] = [
	{
		key: "photography",
		images: [
			{
				src: "/assets/photography/1.webp",
				alt: "California sunset",
				caption: "A rather serene California sunset",
			},
			{
				src: "/assets/photography/2.webp",
				alt: "Iceland golden hour",
				caption: "Shades of Iceland's golden hour",
			},
			{
				src: "/assets/photography/3.webp",
				alt: "Jiufen Old Street",
				caption: "九份老街, New Taipei City",
			},
			{
				src: "/assets/photography/4.webp",
				alt: "Utah mountain",
				caption: "Some mountain in Utah",
			},
			{
				src: "/assets/photography/5.webp",
				alt: "Sacré-Cœur",
				caption: "The Basilique du Sacré-Cœur de Montmartre",
			},
			{
				src: "/assets/photography/6.webp",
				alt: "Clothing rack in Japan",
				caption: "A clothing rack I came across in Japan",
			},
			{
				src: "/assets/photography/7.webp",
				alt: "Houses near WashU",
				caption: "Some houses near WashU",
			},
			{
				src: "/assets/photography/8.webp",
				alt: "Street performer",
				caption: "yo how is he doing that?!",
			},
			{
				src: "/assets/photography/9.webp",
				alt: "Keyboard",
				caption: "Performative shot of this keyboard I built",
			},
		],
		description: (
			<p>
				Some shots from travels and everyday life, all shot on my Fujifilm
				X100V. More on my{" "}
				<a
					href="https://www.instagram.com/ethn.raw/"
					target="_blank"
					className="plain-link"
					rel="noreferrer"
				>
					instagram
				</a>
				.
			</p>
		),
	},
	{
		key: "chelsea",
		images: [
			{
				src: "/assets/chelseacommons-asset.png",
				alt: "Chelsea Commons",
				caption: "Design stuff for Chelsea Commons",
			},
		],
		description: (
			<p>
				<a
					href="https://chelseacommons.co"
					target="_blank"
					className="plain-link"
					rel="noreferrer"
				>
					Chelsea Commons
				</a>{" "}
				is a summer community for ambitious interns in NYC. Built by 12 interns
				living together in Manhattan.
			</p>
		),
	},
	{
		key: "dogs",
		images: [
			{
				src: "/assets/dogs.jpeg",
				alt: "My Dawgs 😎",
				caption: "My Dawgs 😎",
			},
		],
		description: (
			<p>
				I'm allergic to dogs, but my family got two anyway. Their names are
				Baxter and Benji.
			</p>
		),
	},
	{
		key: "norwegians",
		images: [
			{
				src: "/assets/me-and-norwegians.jpeg",
				alt: "Friends from exchange in Hong Kong 🇭🇰",
				caption: "Some of my friends from exchange in Hong Kong 🇭🇰",
			},
		],
		description: null,
	},
	{
		key: "typing",
		images: [
			{
				src: "/assets/monkeytype-record.png",
				alt: "Monkeytype record",
				caption:
					"Not to flex but... here's my current Monkeytype 15 second record",
			},
		],
		description: null,
	},
	{
		key: "350z",
		images: [
			{
				src: "/assets/350z.png",
				alt: "Nissan 350Z",
				caption: "My wonderful 6-speed 2004 Nissan 350Z",
			},
		],
		description: null,
	},
	{
		key: "wisdom",
		images: [
			{
				src: "/assets/wisdom.jpeg",
				alt: "😋🥓🥚🧀",
			},
		],
		description: null,
	},
];

function ImageCarousel({ images }: { images: PreviewImage[] }) {
	const [index, setIndex] = useState(0);
	const current = images[index];
	const total = images.length;

	return (
		<div>
			<div className="preview-card relative">
				{images.map((img, i) => (
					<div key={img.src} className={i === index ? "block" : "hidden"}>
						<Image src={img.src} alt={img.alt} layout="fullWidth" />
					</div>
				))}
			</div>
			<div className="flex items-center justify-between mt-2">
				<span
					className="text-sm font-sans"
					style={{ color: "oklch(0.9 0.01 286)", lineHeight: "1.2em" }}
				>
					{current.caption}
				</span>
				{total > 1 && (
					<div className="flex items-center gap-2 text-xs text-muted-foreground font-serif flex-shrink-0 ml-4">
						<button
							type="button"
							onClick={() => setIndex((i) => (i - 1 + total) % total)}
							className="-m-2 cursor-pointer p-2 hover:text-foreground"
						>
							<ChevronLeft className="w-3 h-3" />
						</button>
						<span>
							{index + 1}/{total}
						</span>
						<button
							type="button"
							onClick={() => setIndex((i) => (i + 1) % total)}
							className="-m-2 cursor-pointer p-2 hover:text-foreground"
						>
							<ChevronRight className="w-3 h-3" />
						</button>
					</div>
				)}
			</div>
		</div>
	);
}

function PreviewCard({ item }: { item: PreviewItem }) {
	return (
		<div id={`preview-${item.key}`} className="space-y-1">
			<ImageCarousel images={item.images} />
			<div
				className="text-sm text-muted-foreground"
				style={{ lineHeight: "1.2em" }}
			>
				{item.description}
			</div>
		</div>
	);
}

function PreviewGallery() {
	return (
		<div className="relative space-y-10">
			{PREVIEW_ITEMS.map((item) => (
				<PreviewCard key={item.key} item={item} />
			))}
		</div>
	);
}

function App() {
	const { data } = Route.useLoaderData();

	return (
		<Layout activeSection="about" previewContent={<PreviewGallery />}>
			<div
				className="relative space-y-6 text-lg text-muted-foreground font-serif"
				style={{ lineHeight: "1.5em" }}
			>
				<p>
					Hey, I'm Ethan! Last summer I interned at{" "}
					<a
						href="https://ramp.com"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/ramp-logo.png"
							alt="Ramp"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">Ramp</span>
					</a>
					, working across the card platform, international, and applied AI
					teams. I was also an{" "}
					<a
						href="https://www.8vc.com/fellowships"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/8vc-logo.png"
							alt="8VC"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">8VC fellow</span>
					</a>
					. Currently building{" "}
					<a
						href="https://chelseacommons.co"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/cc-logo.png"
							alt="Chelsea Commons"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">Chelsea Commons</span>
					</a>
					, a hacker house for the most ambitious NYC and SF builders.
				</p>

				<p>
					I previously cofounded{" "}
					<a
						href="https://connectalum.com"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/connectalum-logo.png"
							alt="Connect"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">Connect</span>
					</a>
					, an EdTech company serving 10,000+ students across multiple school
					districts and universities.
				</p>

				<p>
					I'm a senior at{" "}
					<a
						href="https://washu.edu/"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/washu-logo.png"
							alt="WashU"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">WashU</span>
					</a>{" "}
					studying CS and finance, and previously went on exchange at{" "}
					<a
						href="https://hkust.edu.hk/"
						target="_blank"
						rel="noopener noreferrer"
						className="whitespace-nowrap no-underline"
					>
						<img
							src="/assets/logos/hkust-logo.png"
							alt="HKUST"
							className="inline h-[1em] w-[1em] object-contain align-[-0.125em]"
						/>{" "}
						<span className="link-text">HKUST</span>
					</a>
					. I was also a Lead Software Engineer at DevSTAC, helped organize
					HackWashU, worked on the WashU Robotics Rover team, and maybe some
					more stuff that's not immediately coming to mind.
				</p>

				{/* <p>
						Outside of work I{" "}
						<a
							href="https://www.instagram.com/ethn.raw/"
							target="_blank"
							rel="noopener noreferrer"
						>
							shoot 35mm
						</a>
						, play Mahjong, tinker with hardware, and{" "}
						<Link to="/writing">write</Link> whatever's on my mind. Currently
						thinking about multi-agent orchestration, physical intelligence and
						robotics, the human condition, and what show to watch next
						(recommendations encouraged 🙏).
					</p> */}

				<p>
					Outside of work I{" "}
					<a
						href="https://www.instagram.com/ethn.raw/"
						target="_blank"
						rel="noopener noreferrer"
					>
						shoot 35mm
					</a>
					, play Mahjong, tinker with hardware, and play piano. Currently
					thinking about multi-agent orchestration, physical intelligence and
					robotics, the human condition, and what show to watch next
					(recommendations encouraged 🙏).
				</p>

				<p>
					You can reach me at{" "}
					<a href="mailto:hey@ethans.site">hey@ethans.site</a>. Happy to chat
					about anything!
				</p>

				{data?.weeks && <ContributionGrid weeks={data.weeks} baseDelay={0} />}
			</div>
		</Layout>
	);
}
