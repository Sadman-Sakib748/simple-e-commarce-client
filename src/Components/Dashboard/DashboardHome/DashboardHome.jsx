import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import useAxiosSecure from "../../../hooks/useAxiousSecure";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardHome = () => {
  const axiosSecure = useAxiosSecure();
  const [counts, setCounts] = useState({ users: 0, products: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        setLoading(true);
        const res = await axiosSecure.get("/counts");
        setCounts(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchCounts();
  }, [axiosSecure]);

  const data = {
    labels: ["Users", "Products", "Orders"],
    datasets: [
      {
        label: "Total Count",
        data: [counts.users, counts.products, counts.orders],
        backgroundColor: ["#3B82F6", "#10B981", "#F59E0B"],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Dashboard Counts" },
    },
  };

  if (loading) return <p className="text-gray-500 text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Toaster position="top-right" />
      <h2 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h2>
      <Bar data={data} options={options} />
    </div>
  );
};

export default DashboardHome;
