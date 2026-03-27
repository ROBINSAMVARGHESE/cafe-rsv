import styled, { createGlobalStyle, keyframes } from "styled-components";
import { useState, useRef } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

// ─── Animations ───────────────────────────────────────────────────────────────
const fadeIn = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); }`;
const pulse = keyframes`0%,100% { box-shadow: 0 0 0 0 rgba(244,162,97,0.4); } 50% { box-shadow: 0 0 0 10px rgba(244,162,97,0); }`;

// ─── Global ───────────────────────────────────────────────────────────────────
const DarkGlobal = createGlobalStyle`
  body { background: ${p => p.$dark ? "#0f1923" : "#f5f0eb"}; transition: background 0.4s; }
`;

// ─── Layout ───────────────────────────────────────────────────────────────────
const Wrapper = styled.div`
  min-height: 100vh;
  background: ${p => p.$dark ? "#0f1923" : "#f5f0eb"};
  display: flex;
  font-family: 'Georgia', serif;
  transition: background 0.4s, color 0.4s;
  color: ${p => p.$dark ? "#e8ddd0" : "#1a1208"};
`;

const Sidebar = styled.aside`
  width: 240px;
  min-height: 100vh;
  background: ${p => p.$dark ? "#162130" : "#264653"};
  display: flex;
  flex-direction: column;
  padding: 40px 0 30px;
  position: sticky;
  top: 0;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    min-height: auto;
    position: relative;
    padding: 20px 0 10px;
  }
`;

const SidebarTitle = styled.div`
  color: #f4a261;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  padding: 0 28px 24px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
  margin-bottom: 12px;
`;

const NavItem = styled.button`
  background: none;
  border: none;
  color: ${p => p.$active ? "#f4a261" : "rgba(255,255,255,0.65)"};
  font-family: 'Georgia', serif;
  font-size: 14px;
  cursor: pointer;
  padding: 13px 28px;
  text-align: left;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  border-left: 3px solid ${p => p.$active ? "#f4a261" : "transparent"};
  background: ${p => p.$active ? "rgba(244,162,97,0.08)" : "transparent"};
  transition: all 0.2s;

  &:hover {
    color: #f4a261;
    background: rgba(244,162,97,0.06);
  }
`;

const NavGroup = styled.div`
  padding: 16px 28px 6px;
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  font-weight: 700;
  margin-top: 8px;
`;

const Main = styled.main`
  flex: 1;
  padding: 48px 56px;
  animation: ${fadeIn} 0.4s ease;

  @media (max-width: 1024px) { padding: 32px 24px; }
  @media (max-width: 768px)  { padding: 24px 16px; }
`;

// ─── Section ─────────────────────────────────────────────────────────────────
const SectionTitle = styled.h2`
  font-size: 26px;
  margin: 0 0 6px;
  color: ${p => p.$dark ? "#f4a261" : "#264653"};
  font-weight: 400;
  letter-spacing: -0.5px;
`;

const SectionSub = styled.p`
  font-size: 13px;
  color: ${p => p.$dark ? "rgba(232,221,208,0.5)" : "rgba(26,18,8,0.45)"};
  margin: 0 0 36px;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${p => p.$dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"};
  margin: 36px 0;
`;

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AvatarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 40px;

  @media (max-width: 600px) { flex-direction: column; align-items: flex-start; }
`;

const AvatarCircle = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: ${p => p.$src ? `url(${p.$src}) center/cover` : "linear-gradient(135deg, #f4a261, #e76f51)"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
  animation: ${pulse} 3s infinite;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 3px solid #f4a261;

  &:hover::after {
    content: '📷 Change';
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-family: 'Georgia', serif;
    color: white;
    border-radius: 50%;
  }
`;

const AvatarMeta = styled.div``;
const AvatarName = styled.div`font-size: 22px; font-weight: 700; margin-bottom: 4px;`;
const AvatarEmail = styled.div`font-size: 13px; opacity: 0.5; margin-bottom: 12px;`;

const UploadBtn = styled.label`
  display: inline-block;
  padding: 8px 20px;
  border-radius: 20px;
  background: #f4a261;
  color: #1a1208;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: background 0.2s;
  font-family: 'Georgia', serif;

  &:hover { background: #e76f51; color: white; }
  input { display: none; }
`;

// ─── Form ─────────────────────────────────────────────────────────────────────
const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;

const FullRow = styled.div`grid-column: 1 / -1;`;

const Field = styled.div`display: flex; flex-direction: column; gap: 7px;`;

const Label = styled.label`
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${p => p.$dark ? "rgba(232,221,208,0.55)" : "rgba(26,18,8,0.45)"};
`;

const Input = styled.input`
  padding: 12px 16px;
  border-radius: 10px;
  border: 1.5px solid ${p => p.$dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"};
  background: ${p => p.$dark ? "rgba(255,255,255,0.04)" : "white"};
  color: ${p => p.$dark ? "#e8ddd0" : "#1a1208"};
  font-size: 14px;
  font-family: 'Georgia', serif;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:focus {
    border-color: #f4a261;
    box-shadow: 0 0 0 3px rgba(244,162,97,0.15);
  }

  &::placeholder { opacity: 0.35; }
`;

const Select = styled.select`
  padding: 12px 16px;
  border-radius: 10px;
  border: 1.5px solid ${p => p.$dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"};
  background: ${p => p.$dark ? "rgba(255,255,255,0.04)" : "white"};
  color: ${p => p.$dark ? "#e8ddd0" : "#1a1208"};
  font-size: 14px;
  font-family: 'Georgia', serif;
  outline: none;
  cursor: pointer;

  &:focus { border-color: #f4a261; }

  option { background: ${p => p.$dark ? "#162130" : "white"}; }
`;

const Textarea = styled.textarea`
  padding: 12px 16px;
  border-radius: 10px;
  border: 1.5px solid ${p => p.$dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.12)"};
  background: ${p => p.$dark ? "rgba(255,255,255,0.04)" : "white"};
  color: ${p => p.$dark ? "#e8ddd0" : "#1a1208"};
  font-size: 14px;
  font-family: 'Georgia', serif;
  outline: none;
  resize: vertical;
  min-height: 90px;
  transition: border-color 0.2s;

  &:focus { border-color: #f4a261; }
  &::placeholder { opacity: 0.35; }
`;

// ─── Toggle ───────────────────────────────────────────────────────────────────
const ToggleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid ${p => p.$dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"};

  &:last-child { border-bottom: none; }
`;

const ToggleLabel = styled.div``;
const ToggleName = styled.div`font-size: 15px; font-weight: 500; margin-bottom: 2px;`;
const ToggleDesc = styled.div`font-size: 12px; opacity: 0.45;`;

const ToggleTrack = styled.div`
  width: 44px;
  height: 24px;
  border-radius: 12px;
  background: ${p => p.$on ? "#f4a261" : (p.$dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.15)")};
  position: relative;
  cursor: pointer;
  transition: background 0.3s;
  flex-shrink: 0;
`;

const ToggleThumb = styled.div`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  position: absolute;
  top: 3px;
  left: ${p => p.$on ? "23px" : "3px"};
  transition: left 0.3s;
  box-shadow: 0 1px 4px rgba(0,0,0,0.25);
`;

// ─── Buttons ──────────────────────────────────────────────────────────────────
const SaveBtn = styled.button`
  margin-top: 28px;
  padding: 13px 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #f4a261, #e76f51);
  color: white;
  border: none;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Georgia', serif;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.1s;

  &:hover { opacity: 0.9; transform: translateY(-1px); }
  &:active { transform: translateY(0); }
`;

const DangerBtn = styled.button`
  padding: 12px 28px;
  border-radius: 10px;
  background: transparent;
  color: #e63946;
  border: 1.5px solid #e63946;
  font-size: 14px;
  font-weight: 700;
  font-family: 'Georgia', serif;
  cursor: pointer;
  transition: all 0.2s;

  &:hover { background: #e63946; color: white; }
`;

const Toast = styled.div`
  position: fixed;
  bottom: 28px;
  right: 28px;
  background: #2a9d8f;
  color: white;
  padding: 14px 24px;
  border-radius: 10px;
  font-size: 14px;
  font-family: 'Georgia', serif;
  box-shadow: 0 8px 24px rgba(0,0,0,0.18);
  animation: ${fadeIn} 0.3s ease;
  z-index: 999;
`;

// ─── Card ─────────────────────────────────────────────────────────────────────
const Card = styled.div`
  background: ${p => p.$dark ? "rgba(255,255,255,0.03)" : "white"};
  border: 1px solid ${p => p.$dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)"};
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 24px;
`;

// ─── Toggle helper ────────────────────────────────────────────────────────────
const Toggle = ({ on, onChange, dark }) => (
  <ToggleTrack $on={on} $dark={dark} onClick={() => onChange(!on)}>
    <ToggleThumb $on={on} />
  </ToggleTrack>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("profile");
  const [avatarSrc, setAvatarSrc] = useState(null);
  const [toast, setToast] = useState("");
  const fileRef = useRef();

  // Profile fields
  const [profile, setProfile] = useState({
    fullName: user?.displayName || "",
    username: user?.username || "",
    bio: "",
    dob: "",
    gender: "",
    phone: "",
    website: "",
    instagram: "",
    twitter: "",
  });

  // Account settings
  const [account, setAccount] = useState({
    email: user?.email || "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Notification settings
  const [notifs, setNotifs] = useState({
    emailNotifs: true,
    pushNotifs: false,
    smsAlerts: false,
  });

  // Appearance
  const [dark, setDark] = useState(false);
  const [language, setLanguage] = useState("en");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) setAvatarSrc(URL.createObjectURL(file));
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    showToast("✅ Profile updated successfully!");
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (account.newPassword !== account.confirmPassword) {
      showToast("❌ Passwords do not match!");
      return;
    }
    showToast("✅ Password changed successfully!");
    setAccount(a => ({ ...a, oldPassword: "", newPassword: "", confirmPassword: "" }));
  };

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure? This action cannot be undone.")) {
      logout();
      navigate("/");
    }
  };

  const avatarLetter = profile.fullName?.[0] || user?.email?.[0] || "U";

  const tabs = [
    { id: "profile",  icon: "👤", label: "Profile" },
    { id: "account",  icon: "🔐", label: "Account",  group: "Settings" },
    { id: "notifs",   icon: "🔔", label: "Notifications" },
    { id: "appearance", icon: "🎨", label: "Appearance" },
  ];

  return (
    <>
      <DarkGlobal $dark={dark} />
      <Wrapper $dark={dark}>
        {/* ── Sidebar ── */}
        <Sidebar $dark={dark}>
          <SidebarTitle>RSV Café</SidebarTitle>
          {tabs.map((t, i) => (
            <>
              {t.group && <NavGroup key={`g-${i}`}>{t.group}</NavGroup>}
              <NavItem key={t.id} $active={tab === t.id} onClick={() => setTab(t.id)}>
                <span>{t.icon}</span> {t.label}
              </NavItem>
            </>
          ))}
        </Sidebar>

        {/* ── Main ── */}
        <Main>
          {/* ── PROFILE TAB ── */}
          {tab === "profile" && (
            <form onSubmit={handleProfileSave}>
              <SectionTitle $dark={dark}>My Profile</SectionTitle>
              <SectionSub $dark={dark}>Manage how others see you on RSV Café</SectionSub>

              {/* Avatar */}
              <AvatarSection>
                <AvatarCircle $src={avatarSrc} onClick={() => fileRef.current.click()}>
                  {!avatarSrc && avatarLetter.toUpperCase()}
                </AvatarCircle>
                <AvatarMeta>
                  <AvatarName>{profile.fullName || "Your Name"}</AvatarName>
                  <AvatarEmail>{user?.email}</AvatarEmail>
                  <UploadBtn>
                    📷 Upload Photo
                    <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} />
                  </UploadBtn>
                </AvatarMeta>
              </AvatarSection>

              <Card $dark={dark}>
                <Grid>
                  <Field>
                    <Label $dark={dark}>Full Name</Label>
                    <Input $dark={dark} placeholder="John Doe" value={profile.fullName}
                      onChange={e => setProfile(p => ({ ...p, fullName: e.target.value }))} />
                  </Field>
                  <Field>
                    <Label $dark={dark}>Username</Label>
                    <Input $dark={dark} placeholder="@johndoe" value={profile.username}
                      onChange={e => setProfile(p => ({ ...p, username: e.target.value }))} />
                  </Field>
                  <Field>
                    <Label $dark={dark}>Date of Birth</Label>
                    <Input $dark={dark} type="date" value={profile.dob}
                      onChange={e => setProfile(p => ({ ...p, dob: e.target.value }))} />
                  </Field>
                  <Field>
                    <Label $dark={dark}>Gender</Label>
                    <Select $dark={dark} value={profile.gender}
                      onChange={e => setProfile(p => ({ ...p, gender: e.target.value }))}>
                      <option value="">Prefer not to say</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="nonbinary">Non-binary</option>
                      <option value="other">Other</option>
                    </Select>
                  </Field>
                  <Field>
                    <Label $dark={dark}>Phone Number</Label>
                    <Input $dark={dark} placeholder="+91 98765 43210" value={profile.phone}
                      onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} />
                  </Field>
                  <Field>
                    <Label $dark={dark}>Website</Label>
                    <Input $dark={dark} placeholder="https://yoursite.com" value={profile.website}
                      onChange={e => setProfile(p => ({ ...p, website: e.target.value }))} />
                  </Field>
                  <FullRow>
                    <Field>
                      <Label $dark={dark}>Bio</Label>
                      <Textarea $dark={dark} placeholder="Tell us a little about yourself…" value={profile.bio}
                        onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
                    </Field>
                  </FullRow>
                </Grid>
              </Card>

              <Card $dark={dark}>
                <Label $dark={dark} style={{ marginBottom: 16, display: "block" }}>Social Links</Label>
                <Grid>
                  <Field>
                    <Label $dark={dark}>Instagram</Label>
                    <Input $dark={dark} placeholder="@yourhandle" value={profile.instagram}
                      onChange={e => setProfile(p => ({ ...p, instagram: e.target.value }))} />
                  </Field>
                  <Field>
                    <Label $dark={dark}>Twitter / X</Label>
                    <Input $dark={dark} placeholder="@yourhandle" value={profile.twitter}
                      onChange={e => setProfile(p => ({ ...p, twitter: e.target.value }))} />
                  </Field>
                </Grid>
              </Card>

              <SaveBtn type="submit">Save Profile</SaveBtn>
            </form>
          )}

          {/* ── ACCOUNT TAB ── */}
          {tab === "account" && (
            <div>
              <SectionTitle $dark={dark}>Account Settings</SectionTitle>
              <SectionSub $dark={dark}>Manage your email, password, and account security</SectionSub>

              <Card $dark={dark}>
                <Label $dark={dark} style={{ marginBottom: 12, display: "block" }}>Email Address</Label>
                <Input $dark={dark} style={{ width: "100%", boxSizing: "border-box" }}
                  value={account.email}
                  onChange={e => setAccount(a => ({ ...a, email: e.target.value }))} />
                <SaveBtn style={{ marginTop: 16 }} onClick={() => showToast("✅ Email updated!")}>
                  Update Email
                </SaveBtn>
              </Card>

              <Card $dark={dark}>
                <form onSubmit={handlePasswordSave}>
                  <Label $dark={dark} style={{ marginBottom: 16, display: "block", fontSize: 14 }}>
                    Change Password
                  </Label>
                  <Grid>
                    <FullRow>
                      <Field>
                        <Label $dark={dark}>Current Password</Label>
                        <Input $dark={dark} type="password" placeholder="••••••••" value={account.oldPassword}
                          onChange={e => setAccount(a => ({ ...a, oldPassword: e.target.value }))} />
                      </Field>
                    </FullRow>
                    <Field>
                      <Label $dark={dark}>New Password</Label>
                      <Input $dark={dark} type="password" placeholder="••••••••" value={account.newPassword}
                        onChange={e => setAccount(a => ({ ...a, newPassword: e.target.value }))} />
                    </Field>
                    <Field>
                      <Label $dark={dark}>Confirm New Password</Label>
                      <Input $dark={dark} type="password" placeholder="••••••••" value={account.confirmPassword}
                        onChange={e => setAccount(a => ({ ...a, confirmPassword: e.target.value }))} />
                    </Field>
                  </Grid>
                  <SaveBtn type="submit">Change Password</SaveBtn>
                </form>
              </Card>

              <Divider $dark={dark} />

              <Card $dark={dark} style={{ borderColor: "rgba(230,57,70,0.25)" }}>
                <SectionTitle $dark={dark} style={{ color: "#e63946", fontSize: 18 }}>
                  Danger Zone
                </SectionTitle>
                <SectionSub $dark={dark} style={{ marginBottom: 20 }}>
                  Once you delete your account, there is no going back. Please be certain.
                </SectionSub>
                <DangerBtn onClick={handleDeleteAccount}>Delete My Account</DangerBtn>
              </Card>
            </div>
          )}

          {/* ── NOTIFICATIONS TAB ── */}
          {tab === "notifs" && (
            <div>
              <SectionTitle $dark={dark}>Notification Settings</SectionTitle>
              <SectionSub $dark={dark}>Choose how RSV Café keeps you in the loop</SectionSub>

              <Card $dark={dark}>
                {[
                  { key: "emailNotifs",  icon: "📧", name: "Email Notifications",  desc: "Order updates, offers and newsletter" },
                  { key: "pushNotifs",   icon: "📲", name: "Push Notifications",   desc: "Real-time alerts on your device" },
                  { key: "smsAlerts",    icon: "💬", name: "SMS Alerts",           desc: "Text messages for order status" },
                ].map(n => (
                  <ToggleRow key={n.key} $dark={dark}>
                    <ToggleLabel>
                      <ToggleName>{n.icon} {n.name}</ToggleName>
                      <ToggleDesc>{n.desc}</ToggleDesc>
                    </ToggleLabel>
                    <Toggle dark={dark} on={notifs[n.key]}
                      onChange={v => setNotifs(prev => ({ ...prev, [n.key]: v }))} />
                  </ToggleRow>
                ))}
              </Card>
              <SaveBtn onClick={() => showToast("✅ Notification preferences saved!")}>
                Save Preferences
              </SaveBtn>
            </div>
          )}

          {/* ── APPEARANCE TAB ── */}
          {tab === "appearance" && (
            <div>
              <SectionTitle $dark={dark}>Appearance</SectionTitle>
              <SectionSub $dark={dark}>Personalise how RSV Café looks for you</SectionSub>

              <Card $dark={dark}>
                <ToggleRow $dark={dark}>
                  <ToggleLabel>
                    <ToggleName>{dark ? "🌙" : "☀️"} {dark ? "Dark Mode" : "Light Mode"}</ToggleName>
                    <ToggleDesc>Switch between light and dark themes</ToggleDesc>
                  </ToggleLabel>
                  <Toggle dark={dark} on={dark} onChange={setDark} />
                </ToggleRow>

                <ToggleRow $dark={dark} style={{ borderBottom: "none", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
                  <ToggleName>🌐 Language / Region</ToggleName>
                  <Select $dark={dark} value={language} onChange={e => setLanguage(e.target.value)}
                    style={{ width: "100%", maxWidth: 300 }}>
                    <option value="en">🇬🇧 English</option>
                    <option value="ml">🇮🇳 Malayalam</option>
                    <option value="hi">🇮🇳 Hindi</option>
                    <option value="ta">🇮🇳 Tamil</option>
                    <option value="fr">🇫🇷 French</option>
                    <option value="de">🇩🇪 German</option>
                    <option value="ar">🇸🇦 Arabic</option>
                  </Select>
                </ToggleRow>
              </Card>

              <SaveBtn onClick={() => showToast("✅ Appearance settings saved!")}>
                Save Appearance
              </SaveBtn>
            </div>
          )}
        </Main>
      </Wrapper>

      {toast && <Toast>{toast}</Toast>}
    </>
  );
};

export default Profile;