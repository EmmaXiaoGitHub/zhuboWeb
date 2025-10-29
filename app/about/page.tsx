"use client";
import Image from "next/image";
import Header from "../../src/components/Header";
import "./about.css";
import Logo2 from "../../src/assets/logo2.png";
import customer1 from "../../src/assets/customer1.png";
import customer2 from "../../src/assets/customer2.png";
import customer3 from "../../src/assets/customer3.png";
import customer4 from "../../src/assets/customer4.png";
import customer5 from "../../src/assets/customer5.png";
import customer6 from "../../src/assets/customer6.png";
import customer7 from "../../src/assets/customer7.png";
import customer8 from "../../src/assets/customer8.png";
import customer9 from "../../src/assets/customer9.png";
import company from "../../src/assets/company.png";

export default function AboutPage() {
  const collab = [
    customer1,
    customer2,
    customer3,
    customer4,
    customer5,
    customer6,
    customer7,
    customer8,
    customer9,
  ];

  return (
    <main className="about-page">
      <Header />

      <section className="about-container">
        {/* 🏢 左侧：公司介绍 + 客户 */}
        <div className="about-left">
          <div className="company-section">
            <div className="section-header">
              <h2>公司介绍</h2>
            </div>

            <div className="company-box">
              {/* 🖼 公司图片 */}
              <div className="company-image">
                <Image
                  src={company}
                  alt="公司大楼"
                  fill
                  className="company-photo"
                />
              </div>

              {/* 🧾 公司信息 */}
              <div className="company-content">
                <div className="company-header">
                  <Image src={Logo2} alt="Zhubo Logo" width={60} height={60} />
                  <div className="company-title">
                    <h1>武汉筑波科技有限责任公司</h1>
                    <p>Wuhan Zhubo Technology Co., Ltd.</p>
                  </div>
                </div>

                <p className="company-description">
                  武汉筑波科技有限责任公司是一家致力于高新技术研发、信息系统集成、
                  软件开发与智能制造的创新型企业。公司聚焦人工智能、智慧城市、
                  以及数字化转型解决方案，为客户提供从咨询、研发到落地的一体化服务。
                </p>
              </div>
            </div>
          </div>

          {/* 🤝 客户与伙伴 */}
          <div className="team-section">
            <h2>客户与伙伴</h2>
            <div className="team-grid">
              {collab.map((img, i) => (
                <div key={i} className="team-card">
                  <Image
                    src={img}
                    alt={`合作伙伴 ${i + 1}`}
                    className="team-avatar"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 📞 右侧：联系我们 */}
        <aside className="contact-sidebar">
          <h2>联系我们</h2>

          <form className="contact-form">
            <label>姓名</label>
            <input type="text" placeholder="请输入姓名" />

            <label>电话</label>
            <input type="tel" placeholder="请输入电话" />

            <label>邮箱</label>
            <input type="email" placeholder="请输入邮箱" />

            <label>留言</label>
            <textarea rows={4} placeholder="请输入留言"></textarea>

            <button type="submit">提交</button>
          </form>

          <div className="contact-info">
            <h3>武汉筑波科技有限责任公司</h3>
            <p>WUHAN ZHUBO TECHNOLOGY CO., LTD</p>
            <p>地址 / Add: 湖北省武汉市...</p>
            <p>电话 / Tel: ...</p>
            <p>邮箱 / E-mail: ...</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
