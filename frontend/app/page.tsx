"use client";

import Link from "next/link";
import Row from "antd/es/row";
import Col from "antd/es/col";
import Card from "antd/es/card";
import Button from "antd/es/button";
import Statistic from "antd/es/statistic";
import Typography from "antd/es/typography";
import Space from "antd/es/space";
import Tag from "antd/es/tag";
import { ThunderboltOutlined, SafetyOutlined, TrophyOutlined, RocketOutlined, EyeOutlined, AlertOutlined } from "@ant-design/icons";

const { Title, Paragraph } = Typography;

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom, #0f172a, #1e293b)" }}>
      {/* Hero Section */}
      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Tag
            icon={<ThunderboltOutlined />}
            color="processing"
            style={{ marginBottom: 24, fontSize: 14, padding: "8px 16px" }}
          >
            AI-Powered Security Intelligence
          </Tag>
          
          <Title
            level={1}
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
              fontWeight: 700,
              marginBottom: 24,
              background: "linear-gradient(to right, #818cf8, #6366f1, #4f46e5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ArgusAI - Smart Contract Guardian
          </Title>
          
          <Paragraph
            style={{
              fontSize: "clamp(1.125rem, 3vw, 1.5rem)",
              color: "#94a3b8",
              marginBottom: 32,
              maxWidth: 800,
              margin: "0 auto 32px",
            }}
          >
            AI-powered security copilot for EVM smart contracts.
            <br />
            Real-time monitoring & guardian protection for your protocols.
          </Paragraph>
          
          <Space size="large" wrap>
            <Link href="/scan">
              <Button type="primary" size="large" icon={<SafetyOutlined />}>
                Scan Contract
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="large" icon={<RocketOutlined />}>
                View Demo
              </Button>
            </Link>
          </Space>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ height: "100%", textAlign: "center" }}
              >
                <ThunderboltOutlined style={{ fontSize: 48, color: "#6366f1", marginBottom: 16 }} />
                <Title level={4}>Instant Results</Title>
                <Paragraph style={{ color: "#94a3b8" }}>
                  Get comprehensive security analysis in under 30 seconds
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ height: "100%", textAlign: "center" }}
              >
                <SafetyOutlined style={{ fontSize: 48, color: "#6366f1", marginBottom: 16 }} />
                <Title level={4}>AI-Powered Analysis</Title>
                <Paragraph style={{ color: "#94a3b8" }}>
                  GPT-4 based vulnerability detection with automated fix suggestions
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card
                hoverable
                style={{ height: "100%", textAlign: "center" }}
              >
                <TrophyOutlined style={{ fontSize: 48, color: "#6366f1", marginBottom: 16 }} />
                <Title level={4}>Guardian Agent</Title>
                <Paragraph style={{ color: "#94a3b8" }}>
                  On-chain monitoring with configurable rules and instant alerts
                </Paragraph>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "80px 24px", borderTop: "1px solid #334155" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Title level={2} style={{ textAlign: "center", marginBottom: 48 }}>
            Multi-Chain Security Platform
          </Title>
          <Row gutter={[24, 24]}>
            <Col xs={12} md={6}>
              <Card style={{ textAlign: "center" }}>
                <Statistic
                  title="Contracts Scanned"
                  value="500+"
                  valueStyle={{ color: "#6366f1", fontSize: 36 }}
                />
              </Card>
            </Col>
            <Col xs={12} md={6}>
              <Card style={{ textAlign: "center" }}>
                <Statistic
                  title="Avg Security Score"
                  value={87}
                  valueStyle={{ color: "#6366f1", fontSize: 36 }}
                />
              </Card>
            </Col>
            <Col xs={12} md={6}>
              <Card style={{ textAlign: "center" }}>
                <Statistic
                  title="Issues Found"
                  value={156}
                  valueStyle={{ color: "#6366f1", fontSize: 36 }}
                />
              </Card>
            </Col>
            <Col xs={12} md={6}>
              <Card style={{ textAlign: "center" }}>
                <Statistic
                  title="Lines Analyzed"
                  value="3.2K"
                  valueStyle={{ color: "#6366f1", fontSize: 36 }}
                />
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Development Roadmap */}
      <section style={{ padding: "80px 24px", borderTop: "1px solid #334155" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Title level={2} style={{ textAlign: "center", marginBottom: 48 }}>
            🚀 Development Progress
          </Title>
          <Row gutter={[24, 24]}>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>✅</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Frontend UI</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    Homepage, Scan, Dashboard, Docs pages with Ant Design
                  </Paragraph>
                  <Tag color="success">Complete</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>✅</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Wallet Integration</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    EVM wallet adapter with MetaMask, WalletConnect support
                  </Paragraph>
                  <Tag color="success">Complete</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>✅</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Mobile Responsive</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    Drawer menu, hamburger button, responsive grid layout
                  </Paragraph>
                  <Tag color="success">Complete</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>🚧</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Backend API</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    FastAPI + GPT-4 integration for contract analysis
                  </Paragraph>
                  <Tag color="processing">In Progress</Tag>
                </Space>
              </Card>
            </Col>
          </Row>
          <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>⏳</div>
                  <Title level={4} style={{ marginBottom: 8 }}>AI Analysis</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    GPT-4 vulnerability detection and fix generation
                  </Paragraph>
                  <Tag color="default">Planned</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>⏳</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Smart Contracts</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    Solidity Guardian contracts via Thirdweb
                  </Paragraph>
                  <Tag color="default">Planned</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>⏳</div>
                  <Title level={4} style={{ marginBottom: 8 }}>NFT Minting</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    Guardian agent monitoring with real-time alerts
                  </Paragraph>
                  <Tag color="default">Planned</Tag>
                </Space>
              </Card>
            </Col>
            <Col xs={24} md={12} lg={6}>
              <Card>
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div style={{ fontSize: 32 }}>⏳</div>
                  <Title level={4} style={{ marginBottom: 8 }}>Results Page</Title>
                  <Paragraph style={{ color: "#94a3b8", marginBottom: 0 }}>
                    Detailed vulnerability reports with fix suggestions
                  </Paragraph>
                  <Tag color="default">Planned</Tag>
                </Space>
              </Card>
            </Col>
          </Row>
        </div>
      </section>

      {/* Supported Chains */}
      <section style={{ padding: "60px 24px", borderTop: "1px solid #334155" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <Title level={3} style={{ marginBottom: 32, color: "#94a3b8" }}>
            Supported Chains
          </Title>
          <Space size={32} wrap style={{ justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <img src="/logos/ethereum.svg" alt="Ethereum" width={48} height={48} />
              <span style={{ color: "#94a3b8", fontSize: 12 }}>Ethereum</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <img src="/logos/polygon.svg" alt="Polygon" width={48} height={48} />
              <span style={{ color: "#94a3b8", fontSize: 12 }}>Polygon</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <img src="/logos/arbitrum.svg" alt="Arbitrum" width={48} height={48} />
              <span style={{ color: "#94a3b8", fontSize: 12 }}>Arbitrum</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <img src="/logos/base.svg" alt="Base" width={48} height={48} />
              <span style={{ color: "#94a3b8", fontSize: 12 }}>Base</span>
            </div>
          </Space>
        </div>
      </section>

      {/* Sponsors & Partners */}
      <section style={{ padding: "60px 24px", borderTop: "1px solid #334155" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <Title level={3} style={{ marginBottom: 32, color: "#94a3b8" }}>
            Built With
          </Title>
          <Space size={48} wrap style={{ justifyContent: "center" }}>
            <img src="/logos/nullshot.svg" alt="Nullshot" height={40} style={{ opacity: 0.8 }} />
            <img src="/logos/thirdweb.svg" alt="Thirdweb" height={40} style={{ opacity: 0.8 }} />
            <img src="/logos/edenlayer.svg" alt="Edenlayer" height={40} style={{ opacity: 0.8 }} />
            <img src="/logos/dorahacks.svg" alt="DoraHacks" height={40} style={{ opacity: 0.8 }} />
          </Space>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <Card
            style={{
              background: "linear-gradient(to right, rgba(99, 102, 241, 0.1), rgba(79, 70, 229, 0.1))",
              border: "1px solid rgba(99, 102, 241, 0.2)",
              borderRadius: 16,
              padding: 48,
              textAlign: "center",
            }}
          >
            <Title level={2} style={{ marginBottom: 16 }}>
              Ready to Secure Your Smart Contracts?
            </Title>
            <Paragraph style={{ fontSize: 18, color: "#94a3b8", marginBottom: 32 }}>
              Start scanning for free. No credit card required.
            </Paragraph>
            <Link href="/scan">
              <Button
                type="primary"
                size="large"
                icon={<SafetyOutlined />}
                style={{ fontSize: 16, height: 48, padding: "0 32px" }}
              >
                Get Started Free
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
