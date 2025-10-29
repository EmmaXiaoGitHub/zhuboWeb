"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Header from "../src/components/Header";
import Main1 from "../src/assets/main1.png";
import Main2 from "../src/assets/main2.png";
import Main3 from "../src/assets/main3.png";
import "./Home.css";

export default function Home() {
  const images = [Main1, Main2, Main3];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="home">
      <Header />

      <section className="hero">
        {images.map((img, i) => (
          <div
            key={i}
            className={`slide ${i === index ? "active" : ""}`}
          >
            <Image src={img} alt={`Slide ${i}`} fill priority className="slide-image" />
          </div>
        ))}
      </section>

  <section className="services">
  <h2>服务简介</h2>
  <div className="cards-container">
    <div className="card">
      <div className="card-image">
通过物联网感知、云计算、大数据与人工智能技术，对水库、河道、水文站等设施进行实时监测与智能分析。系统具备可视化监控、趋势预测、应急调度等功能，可有效提升水利工程运行的安全性与管理效率，为防洪减灾、水资源优化配置提供科学依据。
      </div>
      <div className="card-text">
        <p>智慧水利</p>
      </div>
    </div>

    <div className="card">
      <div className="card-image">
智慧交通系统引入无人船自主航行技术, 通过多传感器融合、AI导航算法与远程监控平台, 实现水域交通的智能化管理。系统具备全程远程监控、智能避障、自主规划及集群协作功能，可广泛应用于港航管理、水域巡检、应急搜救及水上物流运输等场景，推动水上交通迈向自动化与智慧化。
      </div>
      <div className="card-text">
        <p>智慧交通</p>
      </div>
    </div>

    <div className="card">
      <div className="card-image">
        该系统通过部署智能传感器、视频识别设备与边缘计算节点, 实现对施工现场的多维度实时感知与数据采集。依托云平台与AI分析技术, 系统可对人员出入、安全防护、设备运行、环境监测及工程进度进行智能化监管与预警。结合BIM、GIS等数字孪生模型, 形成施工全过程的数字化管理闭环，提升工地安全性、施工效率及管理透明度，为工程建设提供科学决策依据。
      </div>
      <div className="card-text">
        <p>智慧工地</p>
      </div>
    </div>
  </div>
</section>


    <section className="research">
  <h2>研究方向</h2>

  <div className="research-item">
    <div className="number-circle">01</div>
    <p>
      提供水工程与交通工程设计施工过程的数字化模型、仿真分析及信息化平台，
      为数字孪生流域、智能交通提供全生命周期模拟仿真；
    </p>
  </div>

  <div className="research-item">
    <div className="number-circle">02</div>
    <p>
      应用移动机器人、智能传感器、遥感监测手段等新型信息技术，
      构建天、空、地一体化感知网，为数字孪生提供精确物理参数和现实约束条件；
    </p>
  </div>

  <div className="research-item">
    <div className="number-circle">03</div>
    <p>
      围绕“智慧水利”、“智慧交通”和“智慧工地”等应用场景，
      研发新技术、新装备、新系统，构建协同创新的智能应用体系。
    </p>
  </div>
</section>
    </main>
  );
}
