import styled, { keyframes, createGlobalStyle } from "styled-components";
import { useState } from "react";

import coffee1 from "../assets/warm Cafe.webp";
import coffee2 from "../assets/Relaxing Outdoor Vibes.webp";
import coffee3 from "../assets/Fresh Dessert Delight.webp";
import coffee4 from "../assets/creamy cappuccino.webp";
import coffee5 from "../assets/Cozy Coffee Setup.webp";
import coffee6 from "../assets/coffee cup.jpeg";

// ─── Prevent body scroll when modal is open ───────────────────
const GlobalStyle = createGlobalStyle`
  body { overflow: ${(p) => (p.$locked ? "hidden" : "auto")}; }
`;

// ─── Animations ───────────────────────────────────────────────
const fadeIn = keyframes`from { opacity: 0; } to { opacity: 1; }`;
const slideUp = keyframes`
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ─── Existing Styled Components (unchanged) ───────────────────
const BlogContainer = styled.div`
  max-width: 1200px;
  margin: 50px auto;
  padding: 0 20px;
`;
const BlogHeader = styled.div`text-align: center; margin-bottom: 50px;`;
const BlogTitle = styled.h1`font-size: 48px; color: #264653; margin-bottom: 20px;`;
const BlogSubtitle = styled.p`font-size: 18px; color: #666;`;

const FeaturedSection = styled.div`
  background: linear-gradient(135deg, #e76f51 0%, #f4a261 100%);
  border-radius: 15px;
  padding: 40px;
  margin-bottom: 50px;
  color: white;
  text-align: center;
`;
const FeaturedTitle = styled.h2`font-size: 36px; margin-bottom: 15px;`;
const FeaturedDate = styled.span`font-size: 14px; display: block; margin-bottom: 15px;`;

const ReadMoreBtn = styled.button`
  background: white;
  color: #e76f51;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
  &:hover { background: #264653; color: white; }
`;

const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
`;
const BlogCard = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  transition: transform 0.2s;
  &:hover { transform: translateY(-4px); }
`;
const BlogImage = styled.div`
  width: 100%;
  height: 200px;
  background-size: cover;
  background-position: center;
`;
const BlogContent = styled.div`padding: 20px;`;
const SearchInput = styled.input`
  padding: 12px 20px;
  border: 2px solid #e76f51;
  border-radius: 25px;
  width: 300px;
  margin: 0 auto 40px;
  display: block;
  outline: none;
  &:focus { border-color: #264653; }
`;

// ─── Modal Styled Components ──────────────────────────────────
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: ${fadeIn} 0.25s ease;
`;

const ModalBox = styled.div`
  background: #fff;
  border-radius: 18px;
  max-width: 780px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 60px rgba(0,0,0,0.3);
  animation: ${slideUp} 0.35s ease;
  position: relative;

  /* custom scrollbar */
  scrollbar-width: thin;
  scrollbar-color: #e76f51 #f4f4f4;
`;

const ModalHeroImage = styled.img`
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: 18px 18px 0 0;
  display: block;
`;

const ModalBody = styled.div`padding: 32px;`;

const ModalCategory = styled.span`
  background: #e76f51;
  color: white;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ModalTitle = styled.h2`
  font-size: 30px;
  color: #264653;
  margin: 14px 0 8px;
  line-height: 1.3;
`;

const ModalMeta = styled.p`font-size: 13px; color: #999; margin-bottom: 20px;`;

const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  background: #f9f9f9;
  border-radius: 12px;
  padding: 14px 18px;
  margin-bottom: 24px;
`;

const AuthorAvatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e76f51, #f4a261);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
`;

const AuthorInfo = styled.div`
  strong { display: block; color: #264653; font-size: 15px; }
  span   { font-size: 13px; color: #888; }
`;

const ArticleText = styled.div`
  font-size: 16px;
  line-height: 1.85;
  color: #444;

  p { margin-bottom: 16px; }

  h4 {
    color: #264653;
    font-size: 18px;
    margin: 24px 0 10px;
  }
`;

const Divider = styled.hr`border: none; border-top: 1px solid #eee; margin: 28px 0;`;

const RelatedTitle = styled.h4`
  font-size: 18px;
  color: #264653;
  margin-bottom: 16px;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
`;

const RelatedCard = styled.div`
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.2s;
  &:hover { transform: translateY(-3px); }
`;

const RelatedImage = styled.div`
  height: 110px;
  background-size: cover;
  background-position: center;
`;

const RelatedContent = styled.div`
  padding: 10px 12px;
  p { font-size: 13px; font-weight: 600; color: #264653; margin: 0 0 3px; }
  span { font-size: 11px; color: #e76f51; }
`;

const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  background: rgba(0,0,0,0.45);
  color: white;
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background 0.2s;
  &:hover { background: #e76f51; }
`;

// ─── Full article content per post ───────────────────────────
const fullArticles = {
  1: {
    author: "Aisha Menon",
    role: "Coffee Enthusiast & Blogger",
    emoji: "☕",
    body: `
      <p>There's something almost meditative about the morning coffee ritual. Before the world wakes up, before notifications flood your screen, there's just you, the kettle, and the quiet promise of a perfect cup.</p>
      <h4>Why Ritual Matters</h4>
      <p>A ritual is more than habit — it's an intentional act. Brewing your coffee slowly, measuring the grounds, listening to the water boil — each step anchors you in the present moment. Studies show that mindful morning routines significantly reduce cortisol spikes and help set a calm tone for the day.</p>
      <h4>Building Your Own Ritual</h4>
      <p>Start by choosing a brew method that demands your attention — a pour-over or French press works beautifully. Use freshly ground beans, heat water to precisely 93°C, and take your time. The extra five minutes you spend are an investment in clarity and calm.</p>
      <p>End your ritual by sitting down — no phone, no laptop — and simply drinking your coffee. Notice the aroma, the warmth of the cup, the first sip. This small act of presence can shift your entire morning.</p>
    `,
  },
  2: {
    author: "Rohan Pillai",
    role: "Barista & Brewing Specialist",
    emoji: "🎯",
    body: `
      <p>Pulling a great espresso is equal parts science and intuition. Get the variables right, and you'll be rewarded with a rich, velvety shot crowned with a honey-brown crema.</p>
      <h4>The Key Variables</h4>
      <p>Dose (usually 18–20g), yield (36–40g out), and time (25–30 seconds) form the holy trinity of espresso. Dialing in means adjusting your grind size until the shot falls within this window consistently.</p>
      <h4>Common Mistakes</h4>
      <p>Channelling — where water finds a shortcut through the puck — is the most common issue. Ensure your tamp is level and your distribution is even before locking in the portafilter. Fresh beans (3–14 days off roast) also make a dramatic difference in shot quality.</p>
    `,
  },
  3: {
    author: "Priya Nair",
    role: "Latte Art Champion",
    emoji: "🎨",
    body: `
      <p>Latte art transforms an ordinary cappuccino into a tiny canvas. With the right milk texture and a steady hand, you can pour hearts, rosettas, and tulips that'll impress anyone.</p>
      <h4>Getting Your Milk Right</h4>
      <p>The secret is microfoam — milk that's been steamed to a silky, paint-like consistency with no large bubbles. Purge your steam wand, submerge the tip just below the surface, and introduce a gentle swirl as you heat to 65°C.</p>
      <h4>The Pour</h4>
      <p>Tilt your cup, pour from height to sink the foam into the espresso, then bring the pitcher close to the surface and wiggle to create your pattern. Practice with water and dish soap before moving to real milk.</p>
    `,
  },
  4: {
    author: "Dev Krishnan",
    role: "Cold Brew Aficionado",
    emoji: "🧊",
    body: `
      <p>Both are served cold, but cold brew and iced coffee are fundamentally different drinks — in brewing method, flavor profile, and caffeine content.</p>
      <h4>Iced Coffee</h4>
      <p>Iced coffee is simply hot-brewed coffee poured over ice. It's quick to make and bright in flavor, but can taste diluted or acidic as the ice melts.</p>
      <h4>Cold Brew</h4>
      <p>Cold brew is steeped in cold water for 12–24 hours, never touching heat. The result is a concentrate that's smooth, chocolatey, and about 67% less acidic. It's perfect for people with sensitive stomachs or those who find regular coffee bitter.</p>
      <p>Which is better? It depends on your mood. Want something bright and fast? Go iced coffee. Want something smooth and mellow? Cold brew is your friend.</p>
    `,
  },
  5: {
    author: "Meera Thomas",
    role: "Sustainability Advocate",
    emoji: "🌿",
    body: `
      <p>Every cup of coffee has a journey behind it — from a farm thousands of miles away to your morning mug. Understanding that journey helps us make choices that are better for the planet.</p>
      <h4>Choose Certified Beans</h4>
      <p>Look for Rainforest Alliance, Fairtrade, or organic certifications. These labels ensure farmers are paid fairly and that growing practices protect biodiversity and soil health.</p>
      <h4>Reduce Waste</h4>
      <p>Switch to a reusable cup, use a French press or moka pot instead of pod machines, and compost your spent coffee grounds — they're excellent for plants and gardens.</p>
      <p>Small changes in how we buy and brew coffee can have a meaningful ripple effect across the entire supply chain.</p>
    `,
  },
  6: {
    author: "Arun Varma",
    role: "Coffee Roaster & Storage Expert",
    emoji: "🫘",
    body: `
      <p>You've invested in great beans — don't let poor storage undo all of that. Coffee has four enemies: air, moisture, heat, and light.</p>
      <h4>The Right Container</h4>
      <p>Store beans in an airtight, opaque container at room temperature. Ceramic or stainless steel canisters with one-way CO₂ valves are ideal. Avoid clear glass jars on your countertop — light degrades the oils quickly.</p>
      <h4>Fridge vs Freezer</h4>
      <p>The fridge is a bad idea — it introduces moisture and the beans absorb fridge odors. The freezer can work for long-term storage if the beans are vacuum-sealed and you freeze them in single-use portions. Never refreeze beans once thawed.</p>
      <p>Buy in smaller quantities more often rather than a large bag that sits for weeks. Freshness is always the best storage strategy.</p>
    `,
  },
};

// ─── Component ────────────────────────────────────────────────
const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    { id: 1, title: "Morning Coffee Ritual",    category: "Coffee Tips",    date: "Mar 20", image: coffee1, description: "Start your day the right way with a mindful morning brew." },
    { id: 2, title: "Espresso Techniques",      category: "Brewing",        date: "Mar 18", image: coffee2, description: "Master the art of pulling the perfect espresso shot." },
    { id: 3, title: "Latte Art Guide",          category: "Skills",         date: "Mar 15", image: coffee3, description: "Learn to create beautiful patterns in your milk foam." },
    { id: 4, title: "Cold Brew vs Iced Coffee", category: "Comparison",     date: "Mar 12", image: coffee4, description: "Understand the key differences between these two cold classics." },
    { id: 5, title: "Sustainable Coffee",       category: "Sustainability", date: "Mar 10", image: coffee5, description: "How your coffee choices can help protect the planet." },
    { id: 6, title: "Bean Storage Secrets",     category: "Storage",        date: "Mar 08", image: coffee6, description: "Keep your beans fresher for longer with these simple tips." },
  ];

  const featuredPost = blogPosts[0];

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (post) => setSelectedPost(post);
  const closeModal = () => setSelectedPost(null);

  const relatedPosts = selectedPost
    ? blogPosts.filter((p) => p.id !== selectedPost.id).slice(0, 3)
    : [];

  return (
    <>
      <GlobalStyle $locked={!!selectedPost} />

      <BlogContainer>
        <BlogHeader>
          <BlogTitle>Our Coffee Blog</BlogTitle>
          <BlogSubtitle>Stories, Tips & Recipes</BlogSubtitle>
        </BlogHeader>

        <FeaturedSection>
          <FeaturedTitle>{featuredPost.title}</FeaturedTitle>
          <FeaturedDate>{featuredPost.date} • {featuredPost.category}</FeaturedDate>
          <p style={{ marginBottom: "20px" }}>{featuredPost.description}</p>
          {/* ✅ Opens modal on click */}
          <ReadMoreBtn onClick={() => openModal(featuredPost)}>
            Read Full Story
          </ReadMoreBtn>
        </FeaturedSection>

        <SearchInput
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <BlogGrid>
          {filteredPosts.map((post) => (
            <BlogCard key={post.id}>
              <BlogImage style={{ backgroundImage: `url(${post.image})` }} />
              <BlogContent>
                <h3 style={{ color: "#264653", marginBottom: "6px" }}>{post.title}</h3>
                <small style={{ color: "#e76f51" }}>{post.date} • {post.category}</small>
                <p style={{ marginTop: "8px", color: "#666", fontSize: "14px" }}>
                  {post.description}
                </p>
                {/* ✅ Each card also has Read More */}
                <ReadMoreBtn
                  onClick={() => openModal(post)}
                  style={{ marginTop: "14px", fontSize: "13px", padding: "8px 20px" }}
                >
                  Read More
                </ReadMoreBtn>
              </BlogContent>
            </BlogCard>
          ))}
        </BlogGrid>
      </BlogContainer>

      {/* ─── Modal ─────────────────────────────────────────── */}
      {selectedPost && (
        <Overlay onClick={closeModal}>
          <ModalBox onClick={(e) => e.stopPropagation()}>
            <CloseBtn onClick={closeModal}>✕</CloseBtn>

            {/* Hero Image */}
            <ModalHeroImage src={selectedPost.image} alt={selectedPost.title} />

            <ModalBody>
              {/* Category + Title + Meta */}
              <ModalCategory>{selectedPost.category}</ModalCategory>
              <ModalTitle>{selectedPost.title}</ModalTitle>
              <ModalMeta>{selectedPost.date} • 5 min read</ModalMeta>

              {/* Author */}
              <AuthorRow>
                <AuthorAvatar>{fullArticles[selectedPost.id].emoji}</AuthorAvatar>
                <AuthorInfo>
                  <strong>{fullArticles[selectedPost.id].author}</strong>
                  <span>{fullArticles[selectedPost.id].role}</span>
                </AuthorInfo>
              </AuthorRow>

              {/* Full Article Text */}
              <ArticleText
                dangerouslySetInnerHTML={{
                  __html: fullArticles[selectedPost.id].body,
                }}
              />

              <Divider />

              {/* Related Posts */}
              <RelatedTitle>📚 Related Posts</RelatedTitle>
              <RelatedGrid>
                {relatedPosts.map((rp) => (
                  <RelatedCard key={rp.id} onClick={() => openModal(rp)}>
                    <RelatedImage style={{ backgroundImage: `url(${rp.image})` }} />
                    <RelatedContent>
                      <p>{rp.title}</p>
                      <span>{rp.category}</span>
                    </RelatedContent>
                  </RelatedCard>
                ))}
              </RelatedGrid>
            </ModalBody>
          </ModalBox>
        </Overlay>
      )}
    </>
  );
};

export default Blog;