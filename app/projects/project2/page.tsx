"use client";
import Image from "next/image";
import Header from "../../../src/components/Header";
import "./project2.css";
import p211 from "../../../src/assets/p2-1-1.png";
import p221 from "../../../src/assets/p2-2-1.png";  
import p231 from "../../../src/assets/p2-3-1.png";
import p241 from "../../../src/assets/p2-4-1.png";
export default function ProjectRailPage() {
  return (
    <main className="project-page">
      <Header />

      <section className="banner-section">
        <Image
          src={p211}
          alt="基于BIM+5D的轨道交通智慧化管控平台系统"
          className="banner-img"
          priority
        />
        <div className="banner-text">
          <h1>基于BIM+5D的轨道交通智慧化管控平台系统</h1>
          <p>INTELLIGENT CONTROL PLATFORM SYSTEM OF RAIL TRANSIT BASED ON BIM+5D</p>
        </div>
      </section>

      <section className="intro-section">
        <h2>系统简介</h2>
        <p className="subtitle">SYSTEM INTRODUCTION</p>
        <p className="content">
          基于 BIM + GIS 技术构建城际铁路车站及区间盾构智慧管控平台，
          以大数据、人工智能、数字孪生为理论技术基础，
          通过研究盾构机实体、人工智能预测的数字模型和远程交互管控的 BIM 模型，
          实现对盾构过程状态的精确化仿真模拟，
          从而实现对城际铁路车站及区间盾构过程的智慧化管控。
        </p>
      </section>

      <section className="function-section">
        <h2>主要功能</h2>
        <p className="subtitle">MAIN FUNCTION</p>
        <ol className="function-list">
          <li>
            <strong>不良地质工况条件下盾构机性能精准建模：</strong>
            利用离散元建模方法，进行盾构机受力条件的模拟仿真分析，
            利用神经网络建模方法，进行盾构机运行状态分析及预测。
          </li>
          <li>
            <strong>城际铁路车站及区间盾构过程智慧管控平台：</strong>
            利用 BIM 模型数字孪生模型及实体模型，
            进行盾构施工过程的全生命周期精细管控。
          </li>
        </ol>
        <Image src={p221} alt="BIM+5D 平台框架" className="function-img" />
      </section>

  
      <section className="features-section">
        <h2>系统特点</h2>
        <p className="subtitle">SYSTEM FEATURES</p>
        <Image src={p231} alt="系统特点" className="feature-img" />
      </section>

      <section className="advantages-section">
        <h2>系统优势</h2>
        <p className="subtitle">SYSTEM ADVANTAGES</p>
        <ol className="function-list">
          <li>盾构施工过程三维建模。</li>
          <li>盾构过程时间进度与成本计算建模。</li>
          <li>多源异构数据采集与仿真分析的盾构机性能状态预测方法。</li>
        </ol>
        <Image src={p241} alt="系统优势" className="advantage-img" />
      </section>
    </main>
  );
}
