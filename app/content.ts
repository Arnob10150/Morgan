export const siteNavigation = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/our-process", label: "Our Process" },
  { href: "/products", label: "Products" },
  { href: "/own-factory", label: "Own Factory" },
  // Blog temporarily disabled.
  // { href: "/blog", label: "Blog" },
  { href: "/contact-us", label: "Contact" },
];

export const socialLinks = [
  { label: "LinkedIn", icon: "bi-linkedin", href: "https://www.linkedin.com/company/morgandesignbd/" },
  { label: "Facebook", icon: "bi-facebook", href: "https://www.facebook.com/MORGANDESIGNBD2022" },
];

export const recentProducts = [
  { name: "Bed sheet", image: "/images/live/footer/01.jpg", href: "/products/home-textile" },
  { name: "Terry towel", image: "/images/live/footer/02.jpg", href: "/products/home-textile" },
  { name: "Cushion cover", image: "/images/live/footer/03.jpg", href: "/products/home-textile" },
  { name: "Sweater", image: "/images/live/footer/04.jpg", href: "/products/sweater" },
  { name: "Front button sweater", image: "/images/live/footer/05.jpg", href: "/products/sweater" },
  { name: "Baby sweater", image: "/images/live/footer/06.jpg", href: "/products/sweater" },
  { name: "Men t-shirt", image: "/images/live/footer/07.jpg", href: "/products/knit" },
  { name: "Active wear", image: "/images/live/footer/08.jpg", href: "/products/knit" },
  { name: "Men shirt", image: "/images/live/footer/09.jpg", href: "/products/woven" },
];

export const contactDetails = {
  address: "Apartment 5-B (5th Floor), House-207, Road No-10, New DOHS, Mohakhali, Dhaka-1206, Bangladesh",
  phones: ["+88029835308", "+88 01819-298-519", "+88 01957-699-725"],
  email: "info@morgandesignbd.com",
  productEmail: "bikash@morgandesignbd.com",
  hours: "Monday – Saturday, 10:00 am – 7:00 pm",
};

export const certifications = [
  { name: "OEKO-TEX® Standard", short: "OEKO-TEX", image: "/images/live/clients/003.png" },
  { name: "WRAP", short: "WRAP", image: "/images/live/clients/002.png" },
  { name: "Sedex", short: "SEDEX", image: "/images/live/clients/001.png" },
  { name: "Business Social Compliance Initiative", short: "BSCI", image: "/images/live/clients/004.png" },
  { name: "Global Organic Textile Standard", short: "GOTS", image: "/images/live/clients/005.png" },
  { name: "Global Recycled Standard", short: "GRS", image: "/images/live/clients/006.png" },
];

export type Product = {
  slug: string;
  name: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  secondaryTitle: string;
  secondaryText: string;
  closingTitle: string;
  closingText: string;
  image: string;
  gallery: string[];
  icon: string;
};

export const products: Product[] = [
  {
    slug: "knit",
    name: "Knit",
    eyebrow: "Superior Knit",
    tagline: "Style yourself with original and unique knitwear in any season.",
    summary: "We have our own knit garment factory with 10 production lines and work with more than 25 knit production houses. Our durable, fashionable and cost-effective knit garments are inspected by an experienced quality-assurance team before export.",
    secondaryTitle: "Grow Your Business with Us",
    secondaryText: "Fashion changes constantly. We combine quality knit fabrics with each customer’s requirements to supply relevant, fashionable products while protecting quality, value and delivery commitments.",
    closingTitle: "We Understand Your Demands",
    closingText: "The knitting industry continues to grow, and so do our capabilities. We prioritize each customer’s needs and make their satisfaction our responsibility.",
    image: "/images/live/products/knit-cover.jpg",
    gallery: ["/images/live/products/knit-1.jpg", "/images/live/products/knit-2.jpg", "/images/live/products/knit-3.webp"],
    icon: "bi-bounding-box-circles",
  },
  {
    slug: "woven",
    name: "Woven",
    eyebrow: "Exceptional Woven",
    tagline: "Woven with excellence, sewn with precision.",
    summary: "We export a broad range of garments made from plain-weave, twill-weave and satin-weave fabrics. Our network includes more than 10 woven garment factories with production capacity prepared for growing worldwide demand.",
    secondaryTitle: "Explore Possibilities with Us",
    secondaryText: "Our woven collections are fashionable, sustainable and exclusive. Strong quality, competitive pricing and on-time shipment help our partners expand their businesses with confidence.",
    closingTitle: "Meeting Changing Demands",
    closingText: "As fashion evolves, we keep pace without compromising fabric quality. Every programme is developed around buyer requirements and long-term satisfaction.",
    image: "/images/live/products/woven-cover.jpg",
    gallery: ["/images/live/products/woven-1.webp", "/images/live/products/woven-2.webp", "/images/live/products/woven-3.jpg"],
    icon: "bi-grid-3x3-gap",
  },
  {
    slug: "sweater",
    name: "Sweater",
    eyebrow: "Marvelous Sweaters",
    tagline: "Comfort, quality and style for every season.",
    summary: "We export fashionable, sustainable and comfortable sweaters at competitive prices through our own and associated factories. Collections cover children’s, men’s and women’s styles for buyers worldwide.",
    secondaryTitle: "Expand Your Business with Us",
    secondaryText: "We focus on fabric quality, customer requirements and on-time shipment. Our sweater network helps international partners access soft, stylish products backed by responsive service.",
    closingTitle: "Experience Better Sweaters",
    closingText: "For more than five years we have exported sweaters to Europe and America, working with more than 15 production houses to meet international demand.",
    image: "/images/live/products/sweater-cover.jpg",
    gallery: ["/images/live/products/sweater-1.jpg", "/images/live/products/sweater-2.jpg", "/images/live/products/sweater-3.jpg"],
    icon: "bi-wind",
  },
  {
    slug: "home-textile",
    name: "Home Textile",
    eyebrow: "Excellent Home Textiles",
    tagline: "Textiles that bring comfort, style and durability home.",
    summary: "We source and export bed sheets, pillow covers, curtains, cushion covers, terry towels, tablecloths and other functional and decorative products for homes and offices at competitive prices.",
    secondaryTitle: "Experience the Best Products",
    secondaryText: "Our team works with more than 15 distinguished industries to execute orders according to buyer requirements, source high-quality products and secure on-time shipment.",
    closingTitle: "Made to Meet Your Needs",
    closingText: "Our sustainable, eco-friendly home-textile range is supported by a network of more than 20 manufacturers serving international buyers.",
    image: "/images/live/products/home-cover.jpg",
    gallery: ["/images/live/products/home-1.jpg", "/images/live/products/home-2.jpg", "/images/live/products/home-3.jpg"],
    icon: "bi-house-heart",
  },
];

export const processSteps = [
  {
    title: "Product Development",
    icon: "bi-pencil-square",
    image: "/images/live/process/development.jpg",
    width: 800,
    height: 615,
    text: "Our teams and vendor partners provide a complete design and product-development service—from private-label concepts and vendor designs to exclusive collections shaped around your brand DNA, quality goals and target value.",
  },
  {
    title: "Merchandising Team",
    icon: "bi-people",
    image: "/images/live/process/team.jpg",
    width: 600,
    height: 430,
    text: "Our merchandisers learn your requirements, engineer the right mix of materials and details, manage costs and monitor every activity throughout the order process to protect quality and delivery.",
  },
  {
    title: "Vendor Selection",
    icon: "bi-building-check",
    image: "/images/live/process/vendor.jpg",
    width: 1300,
    height: 970,
    text: "We match each programme with carefully selected, dependable vendors from our supply base, leveraging long-term partnerships to meet price, delivery, ethical and quality objectives.",
  },
  {
    title: "Production Management",
    icon: "bi-gear-wide-connected",
    image: "/images/live/process/management.jpg",
    width: 800,
    height: 601,
    text: "Experienced production professionals rotate between sites as your eyes and ears on the ground, providing work-in-progress updates and identifying issues early for fast resolution.",
  },
  {
    title: "Quality Assurance",
    icon: "bi-patch-check",
    image: "/images/live/process/quality.jpg",
    width: 612,
    height: 612,
    text: "Quality teams guide development through pre-production, conduct at least two in-line audits during manufacturing and complete a final inspection before delivery.",
  },
  {
    title: "Compliance",
    icon: "bi-shield-check",
    image: "/images/live/process/compliance.jpg",
    width: 800,
    height: 617,
    text: "Our work follows legal requirements, responsible practices and strong internal standards. We partner with vendors that commit to the same ethical and compliance expectations.",
  },
  {
    title: "Logistic Support",
    icon: "bi-globe2",
    image: "/images/live/process/logistics.jpg",
    width: 600,
    height: 600,
    text: "We coordinate the complete logistics process with specialists worldwide, using accurate documentation and current customs knowledge to move products safely and efficiently.",
  },
];

export const blogPosts = [
  {
    title: "Top 5 Woven Fabrics to Stay Breezy in Summer",
    excerpt: "A practical look at breathable woven garments and how smarter fabric choices improve comfort during the warmest months.",
    image: "/images/live/products/woven-cover.jpg",
    href: "https://morgandesignbd.com/blog/woven-fabrics-to-stay-breezy-summer",
  },
  {
    title: "Work Processes of Apparel Manufacturers",
    excerpt: "An overview of the specialist stages that transform designs and materials into quality finished garments ready for delivery.",
    image: "/images/live/home/steps.jpg",
    href: "https://morgandesignbd.com/blog/work-processes-apparel-manufacturers",
  },
  {
    title: "7 Different Types of Knit Fabrics",
    excerpt: "Explore the features, structures and everyday uses that make knitted textiles comfortable, versatile and essential.",
    image: "/images/live/products/knit-cover.jpg",
    href: "https://morgandesignbd.com/blog/different-types-of-knit-fabrics",
  },
];
