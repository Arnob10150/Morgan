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
  /** Caption shown over the production imagery, as on the live site. */
  productionTitle: string;
  /** The live site's own <title>, preserved so search results do not change. */
  pageTitle: string;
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
    tagline: "We have our own knit garments factory with 10 production lines. Also, we are associated with the most renowned knit products manufacturer to ensure excellent Knit Fabric T-shirts, Romper, Kids dress, etc.",
    summary: "knit garment's demand is comparatively more compared to other garments. We have our own knit garments factory with 10 production lines. We relate to more than 25 knit production houses to meet the increasing demand of local and global buyers. The garment's quality depends on its fabric quality. We never compromise with quality. In this case, we have earned the buyer's trust. Our knit garments are durable, fashionable, and cost-effective. Our QA team is well qualified and experienced. So, all our knit garments are exported after being checked by them. We export different styles of knit garments.",
    secondaryTitle: "Grow Your Business with Us",
    secondaryText: "The world of fashion design is constantly changing! Keeping up with the times requires quality products to grow your business. Quality knit is needed to make quality fashion products. With our customer requirement, we supply them the quality knit fashionable products. We assure you that we keep our promises.",
    productionTitle: "Eco-friendly production with high-technology",
    closingTitle: "Understand Your Demands",
    closingText: "The Knitting industries are booming with the passage of time. We understand our customer's demands and give prioritize their need. Your satisfaction is our responsibility. You can rely on us for quality products",
    image: "/images/live/products/knit-cover.jpg",
    gallery: ["/images/live/products/knit-1.jpg", "/images/live/products/knit-2.jpg", "/images/live/products/knit-3.webp"],
    pageTitle: "Knitwear Manufacturer & Exporter in Bangladesh - Morgan Design BD",
    icon: "bi-bounding-box-circles",
  },
  {
    slug: "woven",
    name: "Woven",
    eyebrow: "Exceptional Woven",
    tagline: "We export all kinds of tops, shirts and bottoms on woven fabric with different structures and consent.",
    summary: "As a sourcing company, we are exporting a wide range of woven garments all over the world. A woven garment is made by interlacing two or more threads at right angles to one another. We export woven garments from various woven fabrics including Plain-weave fabric, Twill-weave fabric, and Satin-weave fabric. We are associated with more than 10 woven garments factories with 10 production lines. Worldwide the woven garments demand is increasing, and we have enough associated factories that can meet this demand. Our woven garments are fashionable, sustainable, and exclusive.",
    secondaryTitle: "Explore Possibilities with Us",
    secondaryText: "Our woven fabric products' quality is perfect. We have a variety of woven fabric products that are fashionable, and sustainable. With our products, you can expand your business to the next level. We are associated with more than 21 woven fabrics products producing industries to meet the demand of our valuable customers. The product quality and on-time shipment service make us different in this competitive market",
    productionTitle: "High-technology with eco-friendly production system",
    closingTitle: "Meet Your Demands",
    closingText: "As fashion design changes, we are making ourselves to keep pace with the demand. We never compromise with quality fabrics and act with the demands as the buyers seek for. We always emphasize on the buyer's satisfaction. We provide quality fabrics products for you that bring success to your business. Keep trust in us and let's work together.",
    image: "/images/live/products/woven-cover.jpg",
    gallery: ["/images/live/products/woven-1.webp", "/images/live/products/woven-2.webp", "/images/live/products/woven-3.jpg"],
    pageTitle: "Woven Garments Manufacturer & Exporter in Bangladesh - Morgan Design BD",
    icon: "bi-grid-3x3-gap",
  },
  {
    slug: "sweater",
    name: "Sweater",
    eyebrow: "Marvelous Sweaters",
    tagline: "We export various style of exclusive sweater for Kids, Men's and Women's with competitive prices.",
    summary: "A variety of sweaters are available in the market, but we export fashionable, sustainable, and comfortable sweaters at competitive prices. We have our own and associated factories that are always ready to meet the demand for sweaters. We mainly give focus on our customer's satisfaction and fulfilling their requirements. We never compromise with quality. We have already earned a reputation within a short time for keeping our promises among buyers worldwide. We export various styles of sweaters for kids, Men's and Women's",
    secondaryTitle: "Expand Your Business with Us",
    secondaryText: "Our products will help you to expand your business. Because we export various style sweaters for Kid's, Men's and Women's. We focused on the quality of the fabric, customer demand, and on-time shipments. Let's allow us to contribute to your business growth.",
    productionTitle: "High-tech with eco-sustainable production system",
    closingTitle: "Experience the best sweaters",
    closingText: "We are a well-reputed buying agent. We have been regularly exporting fashionable sweaters in Europe and America for more than five years. We relate to more than 15 sweater production houses to face the demand of international buyers. We sort out the best quality and fashionable sweaters from the local market and export them to global buyers as per their requirements.",
    image: "/images/live/products/sweater-cover.jpg",
    gallery: ["/images/live/products/sweater-1.jpg", "/images/live/products/sweater-2.jpg", "/images/live/products/sweater-3.jpg"],
    pageTitle: "Fashionable Sweater Production & Exporter House in Bangladesh - Morgan Design",
    icon: "bi-wind",
  },
  {
    slug: "home-textile",
    name: "Home Textile",
    eyebrow: "Excellent Home Textiles",
    tagline: "Sourcing worldwide various ranges of functional as well as decorative products mainly used in decorating home and office. We export bedsheet, towel, pillow cover, etc.",
    summary: "As an apparel sourcing and product development agent in Bangladesh, we export worldwide various ranges of functional as well as decorative products mainly used in decorating home and offices such as bed sheets, pillow covers, curtains, cushion covers, terry towels, tablecloths, etc. We export all these products at a competitive price. We associate with more than 15 factories to meet the demands of our valued buyers. Fulfilling your requirements is our responsibility. We always keep our affirmation. We export various types of home and office decorating products.",
    secondaryTitle: "Experience the best Products",
    secondaryText: "We deal with internal spaces and their furnishings. We provide the best quality home textile products with reasonable prices all over the world. The team of Morgan Design is motivated to execute your order properly as per your requirements. We relate to more than 15 distinguished industries to meet the demands of our valued buyers. We source the best products for international buyers as well as make sure on-time shipment.",
    productionTitle: "Eco-sustainable production system & comfortable products",
    closingTitle: "Meet Your Demands",
    closingText: "Your need our products. We have various products in our Home Textiles category. Our Home Textiles products are sustainable and Eco-friendly. We are related to more than 20 Home Textile manufacturers to meet the demands of international buyers. We sort out the best quality products from the local market and trade internationally with competitive prices.",
    image: "/images/live/products/home-cover.jpg",
    gallery: ["/images/live/products/home-1.jpg", "/images/live/products/home-2.jpg", "/images/live/products/home-3.jpg"],
    pageTitle: "Home Textile Sourcing Agent in Bangladesh - Morgan Design BD",
    icon: "bi-house-heart",
  },
];

/**
 * The homepage's "Simple Steps We Follow" band. These four are distinct from
 * `processSteps` — the live site shows a shorter summary here.
 */
export const simpleSteps = [
  {
    title: "Contact with the Buyer",
    icon: "bi-chat-dots",
    text: "We communicate with the buyers and collect orders from them.",
  },
  {
    title: "Develop the product",
    icon: "bi-pencil-square",
    text: "We develop the products and make them approved by the buyers.",
  },
  {
    title: "Quality assurance",
    icon: "bi-patch-check",
    text: "Our quality assurance team makes sure the high-quality of the products",
  },
  {
    title: "On-time Delivery",
    icon: "bi-truck",
    text: "We are energetic and dedicated to ensuring on-time delivery",
  },
];

export const processSteps = [
  {
    title: "Product Development",
    icon: "bi-pencil-square",
    image: "/images/live/process/development.jpg",
    width: 800,
    height: 615,
    text: "The Morgan Design teams, and the design teams of our vendor-partners, offer you a full spectrum of design and product development services - whether you want to create customized products using your own private label designs or use a vendor's product design to save costs. We can also custom design and develop a product or collection that is unique in design aesthetics, quality, and value with your brand's DNA.",
  },
  {
    title: "Merchandising Team",
    icon: "bi-people",
    image: "/images/live/process/team.jpg",
    width: 600,
    height: 430,
    text: "Our expert merchandising teams focus on getting to know you, as our customers. We have ensured the right mix of materials and design details to achieve your target price point and build quality. Our expertise in cost engineering will ensure that we produce the best product with quality at the price you require. Morgan Designs has a strong merchandising team to manage, supervise and monitor merchandising activities throughout the order process to ensure your satisfaction and on-time delivery",
  },
  {
    title: "Vendor Selection",
    icon: "bi-building-check",
    image: "/images/live/process/vendor.jpg",
    width: 1300,
    height: 970,
    text: "We match your needs with carefully selected vendors from our supply base capturing the best preferential benefits while leveraging our company position to achieve your price targets and delivery objectives. We work with the most trusted and reliable vendors and suppliers. We are committed to high ethical and fairness standards and have built long-term partnerships with vendors in every major manufacturing country across the globe.",
  },
  {
    title: "Production Management",
    icon: "bi-gear-wide-connected",
    image: "/images/live/process/management.jpg",
    width: 800,
    height: 601,
    text: "To ensure on-time deliveries that meet your order specifications, our experienced highly trained production management professionals rotate between production sites as your eyes and ears on the ground. These teams closely monitor the production process and provide firsthand, work-in-progress updates and identify and report any issues for a quick solution.",
  },
  {
    title: "Quality Assurance",
    icon: "bi-patch-check",
    image: "/images/live/process/quality.jpg",
    width: 612,
    height: 612,
    text: "The quality assurance team advises and guides you from the initial development stage to the pre-production stage. The quality control team is responsible for fulfilling orders and monitoring throughout the manufacturing process, performing a minimum of two in-line audits to avoid problems before they occur and final inspection prior to delivery.",
  },
  {
    title: "Compliance",
    icon: "bi-shield-check",
    image: "/images/live/process/compliance.jpg",
    width: 800,
    height: 617,
    text: "Our internal compliance standards are second to none and have been recognized by customers across the globe. Our work complies with legal requirements and ethical best business practices. We also ensure that we only work with vendors who hold themselves to these same standards",
  },
  {
    title: "Logistic Support",
    icon: "bi-globe2",
    image: "/images/live/process/logistics.jpg",
    width: 600,
    height: 600,
    text: "We manage the entire logistics process for you working with logistics experts around the world to ensure your products get where they need to be. Our experience and expertise allow us to shorten customs entry through timely and accurate documentation, save on duty through the first-sale program and guide you on the changing customs requirements",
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
