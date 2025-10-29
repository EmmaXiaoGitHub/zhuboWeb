"use client";
import { useState } from "react";
import Image from "next/image";
import Header from "../../../src/components/Header";
import "./project3.css";

import p311 from "../../../src/assets/p3-1-1.png"; 
import p321 from "../../../src/assets/p3-3-1.png";
import p341 from "../../../src/assets/p3-4-1.png";
import p342 from "../../../src/assets/p3-4-2.png";
import p343 from "../../../src/assets/p3-4-3.png";

export default function ProjectFormworkPage() {
  const [paused, setPaused] = useState(false);

  const togglePause = () => setPaused((prev) => !prev);

  return (
    <main className="project-page">
      <Header />

      {/* Banner */}
      <section className="banner-section">
        <Image
          src={p311}
          alt="大场景高精度自动校模及监测系统"
          className="banner-img"
          priority
        />
        <div className="banner-text">
          <h1>大场景高精度自动校模及监测系统</h1>
          <p>
            LARGE SCENE HIGH-PRECISION AUTOMATIC FORMWORK POSITIONING & MONITORING SYSTEM
          </p>
        </div>
      </section>

      {/* System Intro */}
      <section className="intro-section">
        <h2>系统简介</h2>
        <p className="subtitle">SYSTEM INTRODUCTION</p>
        <p className="content">
          采用机器视觉、人工智能、摄影测量技术取代传统人工观测方式，
          提供一种基于视觉 AI 的连续翻升模板自动校模及监测系统解决方案。
          同时结合 BIM 技术，构建数据驱动的大场景高精度模板实时监测与智慧管控平台。
        </p>
      </section>

      {/* Main Functions */}
      <section className="function-section">
        <h2>主要功能</h2>
        <p className="subtitle">MAIN FUNCTION</p>

        <div className="function-grid">
          <div className="function-item">
            <div className="function-text">
              <h3>自动校模测量</h3>
              <p>
                利用图像处理与人工智能算法，自动控制全站仪和云台相机依次协同标定、
                标识物检测识别，云台自动控制，模板偏移量计算。
              </p>
            </div>
          </div>

          <div className="function-item">
            <div className="function-text">
              <h3>模板状态监测</h3>
              <p>
                空间储置信姿态分析及校准，模板结构受力分析等。
              </p>
            </div>
          </div>

          <div className="function-item">
            <div className="function-text">
              <h3>智慧管控平台</h3>
              <p>
                建立模板工程可视化模型，实现模板现场环境监控、模板安装调度及标准管理的信息化、
                自动化与智慧化。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* System Features */}
      <section className="features-section">
        <h2>系统特点</h2>
        <p className="subtitle">SYSTEM FEATURES</p>
        <Image src={p321} alt="系统特点" className="feature-img" />
      </section>

      {/* System Advantages */}
      <section className="advantages-section">
        <h2>系统优势</h2>
        <p className="subtitle">SYSTEM ADVANTAGES</p>

        <div className="advantage-circles">
          <div className="circle-item">
            <p>基于视觉AI的连续翻升模板自动测量技术。</p>
          </div>
          <div className="circle-item">
            <p>基于大数据分析的连续翻升模板校准策略优化。</p>
          </div>
          <div className="circle-item">
            <p>基于BIM与数据驱动的连续翻升模板信息交互管理。</p>
          </div>
        </div>

        {/* Auto-scroll gallery */}
        <div
          className={`advantage-scroll ${paused ? "paused" : ""}`}
          onClick={togglePause}
        >
          <div className="scroll-track">
            <Image src={p341} alt="p341" className="advantage-img" />
            <Image src={p342} alt="p342" className="advantage-img" />
            <Image src={p343} alt="p343" className="advantage-img" />
            {/* Duplicate for seamless loop */}
            <Image src={p341} alt="p341-dup" className="advantage-img" />
            <Image src={p342} alt="p342-dup" className="advantage-img" />
            <Image src={p343} alt="p343-dup" className="advantage-img" />
          </div>
        </div>
      </section>
    </main>
  );
}
