"use client";
import Image from "next/image";
import Header from "../../../src/components/Header";
import "./project1.css";
import p111 from "../../../src/assets/p1-1-1.png";
import p112 from "../../../src/assets/p1-1-2.png";
import p113 from "../../../src/assets/p1-1-3.png";
import p114 from "../../../src/assets/p1-1-4.png";

export default function Project1Page() {
  return (
    <main className="project-page">
      <Header />

      <section className="banner-section">
        <Image
           src={p111}
          alt="智慧水库信息系统"
          className="banner-img"
          priority
        />
        <div className="banner-text">
          <h1>智慧水库信息系统</h1>
          <p>INTELLIGENT RESERVOIR INFORMATION SYSTEM</p>
        </div>
      </section>

      <section className="intro-section">
        <h2>系统简介</h2>
        <p className="subtitle">SYSTEM INTRODUCTION</p>
        <p className="content">
          利用智能化传感设备，构建针对库坝健康、库岸边/滑坡、泥石流与库底淤积的全方位、全天候、全周期监测网络，
          有机融合大数据、人工智能、物联网技术，自动对监测数据分析、预测、推理，实现水库区域范围内异常事件的动态检测和主动预警。
        </p>
      </section>

      <section className="function-section">
        <h2>主要功能</h2>
        <p className="subtitle">MAIN FUNCTION</p>

        <ol className="function-list">
          <li>
            <strong>库坝健康监测：</strong>
            库区自然环境要素测量、坝体结构监控监测和边坡滑坡监测。
          </li>
          <li>
            <strong>泥石流/库底淤积监测：</strong>
            利用传感器、物联网和人工智能图像识别技术，进行泥石流灾害预警；
            利用无人机测量或测数据结合水动力模型进行库底泥沙淤积预报和预警。
          </li>
          <li>
            <strong>水文预报与调度系统：</strong>
            采用AI算法进行监测数据清洗、参数实时校正及调度方案优化。
          </li>
          <li>
            <strong>智慧管理综合平台：</strong>
            利用物联网和IT软件技术实现水库日常业务流程和库区安全应急方案的数字化和智能化管理。
          </li>
        </ol>

        <div className="image-gallery">
          <div className="gallery-large"> 
               <Image src={p111} alt="p111" />
          </div>
             <div className="gallery-small">
        
          <Image src={p113} alt="p113" />
          <Image src={p114} alt="p114" />
        </div>
        </div>
      </section>



      {/* 🧱 系统特点 */}
      <section className="feature-section">
        <h2>系统特点</h2>
        <p className="subtitle">SYSTEM FEATURES</p>

        <div className="feature-grid">
          <div className="feature-card">
            <h3 className="feature-title feature-blue">数字监测</h3>
            <ul>
              <li>基础环境信息监测</li>
              <li>坝区结构信息监测</li>
              <li>滑坡信息监测</li>
              <li>库底淤积信息监测</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title feature-purple">异常预警</h3>
            <ul>
              <li>气象异常预警</li>
              <li>水文异常预警</li>
              <li>坝体结构异常预警</li>
              <li>堵沙泥石流预警</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title feature-gray">集中管理</h3>
            <ul>
              <li>融合传感器及监测系统</li>
              <li>基于IP远程控制</li>
              <li>统一通信</li>
              <li>预警单元自动检测</li>
            </ul>
          </div>

          <div className="feature-card">
            <h3 className="feature-title feature-silver">综合展现</h3>
            <ul>
              <li>智能监测与主动预报</li>
              <li>综合信息交互</li>
              <li>可视化BIM平台</li>
              <li>智慧水库管控</li>
            </ul>
          </div>
        </div>
      </section>



<section className="advantage-section">
  <h2>系统优势</h2>
  <p className="subtitle">SYSTEM ADVANTAGES</p>

  <div className="advantage-content">
    {/* Left column: text list */}
    <div className="advantage-list">
      <div className="adv-item">
        基于人工智能的地质灾害危险源识别技术
      </div>
      <div className="adv-item">
        滑坡/泥石流地质监测网络体系
      </div>
      <div className="adv-item">
        水库地质灾害主动安全预警
      </div>
      <div className="adv-item">
        智慧水库数字孪生与平行映射
      </div>
    </div>

    {/* Right column: screenshots */}
    <div className="adv-image-grid">
      <Image
        src={require("../../../src/assets/p1-4-2.png")}
        alt="智慧水库监测平台"
        className="adv-img large"
      />
    </div>
  </div>
</section>

    </main>
  );
}
