import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Deal from '../models/Deal.js';

dotenv.config();

const deals = [
    {
        title: '$100,000 in AWS Credits',
        description: 'Get up to $100,000 in AWS credits for your startup over 2 years. Perfect for scaling your infrastructure.',
        longDescription: 'AWS Activate provides startups with the resources needed to quickly get started on AWS, including credits, training, and support. This program offers up to $100,000 in credits over 2 years, access to technical support, and free training resources to help you build with confidence.',
        partner: {
            name: 'Amazon Web Services',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
            website: 'https://aws.amazon.com/activate/',
            description: 'Amazon Web Services offers reliable, scalable, and inexpensive cloud computing services.',
        },
        category: 'Cloud',
        accessLevel: 'verified',
        discount: 'Up to $100,000 in credits',
        value: '$100,000',
        eligibility: [
            'Must be a new AWS customer or early-stage startup',
            'Company must be less than 10 years old',
            'Must not have previously received AWS Activate credits',
            'Requires verification of startup status',
        ],
        claimInstructions: 'Apply through AWS Activate portal with your startup details.',
        featured: true,
    },
    {
        title: '$150,000 Google Cloud Credits',
        description: 'Google for Startups Cloud Program offers up to $150,000 in cloud credits over 2 years.',
        longDescription: 'The Google for Startups Cloud Program provides early-stage startups with the cloud resources they need to grow. Get access to Google Cloud credits, technical training, business support, and Google-wide offers.',
        partner: {
            name: 'Google Cloud',
            logo: 'https://www.gstatic.com/devrel-devsite/prod/v1241c04ebcb2127897d6c18571dc36ae3fe7b7ea6d52d13dbea7ef12ff547c6f/cloud/images/cloud-logo.svg',
            website: 'https://cloud.google.com/startup',
            description: 'Google Cloud provides a suite of cloud computing services that runs on the same infrastructure that Google uses internally.',
        },
        category: 'Cloud',
        accessLevel: 'verified',
        discount: 'Up to $150,000 in credits',
        value: '$150,000',
        eligibility: [
            'Seed to Series A startups',
            'New to Google Cloud or spending less than $1,000/month',
            'Associated with approved partner organization',
        ],
        claimInstructions: 'Apply through Google for Startups portal.',
        featured: true,
    },
    {
        title: 'Notion Free Plus Plan',
        description: 'Get Notion Plus free for up to 6 months. Perfect for organizing your startup workspace.',
        longDescription: 'Notion is the all-in-one workspace for notes, docs, wikis, and project management. With this startup deal, get free access to Notion Plus with unlimited blocks, guests, and file uploads.',
        partner: {
            name: 'Notion',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
            website: 'https://notion.so/startups',
            description: 'Notion is a productivity and collaboration platform that combines notes, databases, kanban boards, wikis, and calendars.',
        },
        category: 'Productivity',
        accessLevel: 'public',
        discount: '6 months free Plus plan',
        value: '$480',
        eligibility: [
            'New Notion workspaces only',
            'Teams of up to 50 members',
        ],
        claimInstructions: 'Sign up with your startup email and apply through the startups program.',
        featured: true,
    },
    {
        title: 'Stripe Fee Credits',
        description: 'Process your first $50,000 in payments without fees. Ideal for early revenue startups.',
        longDescription: 'Stripe Atlas and Stripe for Startups offers fee waivers on your first $50,000 in payment processing. This gives you breathing room as you start generating revenue.',
        partner: {
            name: 'Stripe',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg',
            website: 'https://stripe.com/startups',
            description: 'Stripe is a technology company that builds economic infrastructure for the internet.',
        },
        category: 'Finance',
        accessLevel: 'public',
        discount: 'Waived fees on first $50K',
        value: '$1,400',
        eligibility: [
            'New Stripe accounts',
            'Raised less than $2M in funding',
        ],
        claimInstructions: 'Apply through Stripe for Startups program.',
        featured: true,
    },
    {
        title: 'HubSpot for Startups - 90% Off',
        description: 'Get 90% off HubSpot CRM Suite for your first year. Grow your sales and marketing.',
        longDescription: 'HubSpot for Startups offers massive discounts on the complete CRM platform. Get access to marketing, sales, service, CMS, and operations tools at 90% off for year one.',
        partner: {
            name: 'HubSpot',
            logo: 'https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png',
            website: 'https://hubspot.com/startups',
            description: 'HubSpot is a CRM platform that provides tools for marketing, sales, and customer service.',
        },
        category: 'Marketing',
        accessLevel: 'verified',
        discount: '90% off first year',
        value: '$36,000',
        eligibility: [
            'Raised Series A or less',
            'New HubSpot customers',
            'Associated with approved partner',
        ],
        claimInstructions: 'Apply through HubSpot for Startups portal.',
        featured: true,
    },
    {
        title: 'Figma Free for Startups',
        description: 'Get Figma Professional free for 2 years. Design and prototype your product beautifully.',
        longDescription: 'Figma for Startups provides free access to Figma Professional plan for 2 years. This includes unlimited collaborators, unlimited files, and all professional features.',
        partner: {
            name: 'Figma',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg',
            website: 'https://figma.com/startups',
            description: 'Figma is a collaborative interface design tool used by design teams worldwide.',
        },
        category: 'Design',
        accessLevel: 'public',
        discount: '2 years free Professional',
        value: '$1,440',
        eligibility: [
            'Startups with less than 50 employees',
            'Raised Series A or less',
        ],
        claimInstructions: 'Apply through Figma Startups program with your company details.',
        featured: false,
    },
    {
        title: 'Mixpanel Startup Program',
        description: 'Get $50,000 in Mixpanel credits. Understand your users with powerful analytics.',
        longDescription: 'Mixpanel Startup Program provides advanced product analytics to help you understand how users interact with your product. Track events, analyze funnels, and optimize user experience.',
        partner: {
            name: 'Mixpanel',
            logo: 'https://cdn.worldvectorlogo.com/logos/mixpanel.svg',
            website: 'https://mixpanel.com/startups',
            description: 'Mixpanel is a business analytics platform that helps companies measure user engagement.',
        },
        category: 'Analytics',
        accessLevel: 'verified',
        discount: '$50,000 in credits',
        value: '$50,000',
        eligibility: [
            'Raised less than $8M in funding',
            'New Mixpanel customers',
        ],
        claimInstructions: 'Apply through Mixpanel Startup Program.',
        featured: false,
    },
    {
        title: 'Slack Pro - 25% Off',
        description: 'Get 25% off Slack Pro for your first year. Keep your team connected and productive.',
        longDescription: 'Slack is the collaboration hub for work. With this startup offer, get discounted access to Slack Pro with unlimited message history, app integrations, and group calls.',
        partner: {
            name: 'Slack',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',
            website: 'https://slack.com/startups',
            description: 'Slack is a channel-based messaging platform that brings team communication together.',
        },
        category: 'Communication',
        accessLevel: 'public',
        discount: '25% off first year',
        value: '$1,000',
        eligibility: [
            'New Slack workspaces',
            'Teams of any size',
        ],
        claimInstructions: 'Create a Slack workspace and apply for startup discount.',
        featured: false,
    },
    {
        title: 'MongoDB Atlas Credits',
        description: 'Get $500 in MongoDB Atlas credits. Build modern applications with the document database.',
        longDescription: 'MongoDB Atlas is a fully managed cloud database service. Use these credits to build, deploy, and scale applications with the flexibility of a document model.',
        partner: {
            name: 'MongoDB',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg',
            website: 'https://mongodb.com/startup',
            description: 'MongoDB is a document database with the scalability and flexibility that you want.',
        },
        category: 'Development',
        accessLevel: 'public',
        discount: '$500 in credits',
        value: '$500',
        eligibility: [
            'New MongoDB Atlas customers',
            'Startups of any stage',
        ],
        claimInstructions: 'Sign up for MongoDB Atlas and apply credits.',
        featured: false,
    },
    {
        title: 'Intercom Early Stage Program',
        description: 'Get 95% off Intercom for your first year. Provide world-class customer support.',
        longDescription: 'Intercom is the complete AI-first customer service platform. With the Early Stage program, get access to all features at 95% off to deliver exceptional customer experiences.',
        partner: {
            name: 'Intercom',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Intercom-logo.svg',
            website: 'https://intercom.com/early-stage',
            description: 'Intercom is a customer messaging platform that helps businesses grow through better relationships.',
        },
        category: 'Communication',
        accessLevel: 'verified',
        discount: '95% off first year',
        value: '$15,000',
        eligibility: [
            'Less than $1M in funding',
            'Less than 5 employees',
            'New Intercom customers',
        ],
        claimInstructions: 'Apply through Intercom Early Stage program.',
        featured: true,
    },
    {
        title: 'Vercel Pro Credits',
        description: 'Get $1,000 in Vercel credits. Deploy your frontend instantly with the best DX.',
        longDescription: 'Vercel is the platform for frontend developers, providing the speed and reliability innovators need. Deploy Next.js, React, and more with instant rollbacks and edge functions.',
        partner: {
            name: 'Vercel',
            logo: 'https://assets.vercel.com/image/upload/v1588805858/repositories/vercel/logo.png',
            website: 'https://vercel.com/solutions/startups',
            description: 'Vercel enables developers to ship their best work with an amazing developer experience.',
        },
        category: 'Development',
        accessLevel: 'public',
        discount: '$1,000 in credits',
        value: '$1,000',
        eligibility: [
            'New Vercel Pro accounts',
            'Startups and indie hackers',
        ],
        claimInstructions: 'Sign up for Vercel Pro and apply through startups program.',
        featured: false,
    },
    {
        title: 'Auth0 Startup Plan',
        description: 'Get $10,000 in Auth0 credits. Secure authentication for your application.',
        longDescription: 'Auth0 is the identity platform for development teams. Get secure, extensible, and reliable login for any application. The startup plan includes advanced security features and up to 7,000 active users.',
        partner: {
            name: 'Auth0',
            logo: 'https://cdn.auth0.com/styleguide/latest/lib/logos/img/logo-blue.svg',
            website: 'https://auth0.com/startups',
            description: 'Auth0 provides authentication and authorization as a service.',
        },
        category: 'Security',
        accessLevel: 'verified',
        discount: '$10,000 in credits',
        value: '$10,000',
        eligibility: [
            'Raised less than $5M',
            'New Auth0 customers',
            'Less than 50 employees',
        ],
        claimInstructions: 'Apply through Auth0 Startup Program portal.',
        featured: false,
    },
    {
        title: 'Segment Startup Program',
        description: 'Get $50,000 in Segment credits. Unify your customer data across all platforms.',
        longDescription: 'Segment is the leading customer data platform. Collect, clean, and control your customer data with a single API. Perfect for building a unified view of your customers.',
        partner: {
            name: 'Segment',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Segment_logo.svg',
            website: 'https://segment.com/startups',
            description: 'Segment is a customer data platform that helps you collect and use customer data.',
        },
        category: 'Analytics',
        accessLevel: 'verified',
        discount: '$50,000 in credits',
        value: '$50,000',
        eligibility: [
            'Raised less than $5M',
            'New Segment customers',
        ],
        claimInstructions: 'Apply through Segment Startup Program.',
        featured: false,
    },
    {
        title: 'Linear Free for Startups',
        description: 'Get Linear free for your first year. Modern issue tracking for high-performing teams.',
        longDescription: 'Linear is the tool for planning and building products. It streamlines software development and helps you ship faster with powerful workflows and beautiful design.',
        partner: {
            name: 'Linear',
            logo: 'https://linear.app/static/apple-touch-icon.png',
            website: 'https://linear.app/startups',
            description: 'Linear is the issue tracking tool you will enjoy using.',
        },
        category: 'Productivity',
        accessLevel: 'public',
        discount: '1 year free',
        value: '$960',
        eligibility: [
            'Startups with less than 10 employees',
            'New Linear customers',
        ],
        claimInstructions: 'Sign up for Linear and apply for startup plan.',
        featured: false,
    },
    {
        title: 'Airtable Enterprise Trial',
        description: 'Get 50% off Airtable Pro for 1 year. Build apps and manage workflows without code.',
        longDescription: 'Airtable is a low-code platform for building collaborative apps. Create databases, automate workflows, and build powerful integrations without extensive coding knowledge.',
        partner: {
            name: 'Airtable',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Airtable_Logo.svg',
            website: 'https://airtable.com/startups',
            description: 'Airtable is a cloud collaboration service with spreadsheet-database hybrid functionality.',
        },
        category: 'Productivity',
        accessLevel: 'public',
        discount: '50% off Pro plan',
        value: '$1,200',
        eligibility: [
            'Startups with less than 50 employees',
            'New or existing Airtable customers',
        ],
        claimInstructions: 'Apply through Airtable for Startups program.',
        featured: false,
    },
];

const seedDeals = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing deals
        await Deal.deleteMany({});
        console.log('Existing deals cleared');

        // Insert new deals
        const createdDeals = await Deal.insertMany(deals);
        console.log(`${createdDeals.length} deals seeded successfully`);

        process.exit(0);
    } catch (error) {
        console.error('Error seeding deals:', error);
        process.exit(1);
    }
};

seedDeals();
