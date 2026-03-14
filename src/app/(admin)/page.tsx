'use client';

import { useEffect, useState } from "react";
import StatCard from '@/components/admin/StatCard';
import RevenueLineChart from '@/components/charts/RevenueLineChart';
import TopProductsBarChart from '@/components/charts/TopProductsBarChart';
import { dummyTopProducts } from '@/lib/dummyData';
import "./page.css";

export default function Dashboard() {

  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchRevenue = async () => {
      try {

        const res = await fetch("http://localhost:6000/api/orders");
        const orders = await res.json();

        // ===== GROUP REVENUE BY DATE =====
        const revenueMap: { [key: string]: number } = {};

        orders.forEach((order: any) => {

          const date = new Date(order.updatedAt).toLocaleDateString("vi-VN");

          if (!revenueMap[date]) {
            revenueMap[date] = 0;
          }

          revenueMap[date] += order.totalAmount;

        });

        const formatted = Object.keys(revenueMap).map(date => ({
          date,
          revenue: revenueMap[date]
        }));

        setRevenueData(formatted);

      } catch (error) {
        console.error("Lỗi fetch revenue:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRevenue();

  }, []);


  return (

    <div className="dashboard-container fade-in">

      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Tổng quan hệ thống thương mại điện tử
        </p>
      </div>


      {/* ===== STATISTICS ===== */}
      <div className="stats-wrapper">
        <div className="stats-grid">

          <StatCard
            title="Tổng đơn hàng"
            value="1,248"
            unit=""
            trend="+12%"
          />

          <StatCard
            title="Tổng người dùng"
            value="3,947"
            unit=""
            trend="+8%"
          />

          <StatCard
            title="Doanh thu tháng này"
            value="482.6"
            unit="triệu"
            trend="+18.2%"
          />

        </div>
      </div>


      {/* ===== CHARTS ===== */}
      <div className="charts-grid">

        <div className="chart-card">

          <div className="chart-header">
            <h2 className="chart-title">
              Doanh thu 7 ngày gần nhất
            </h2>

            <span className="chart-badge">
              realtime
            </span>

          </div>

          {loading ? (
            <p>Đang tải dữ liệu...</p>
          ) : (
            <RevenueLineChart data={revenueData} />
          )}

        </div>


        <div className="chart-card">

          <h2 className="chart-title">
            Top sản phẩm bán chạy
          </h2>

          <TopProductsBarChart data={dummyTopProducts} />

        </div>

      </div>

    </div>

  );

}