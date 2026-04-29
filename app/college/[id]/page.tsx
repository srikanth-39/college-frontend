"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

const API = "https://college-backend-do5d.onrender.com";

export default function CollegeDetail() {
  const params = useParams();
  const [college, setCollege] = useState<any>(null);

  useEffect(() => {
    if (!params?.id) return;

    axios
      .get(`${API}/colleges/${params.id}`)
      .then((res) => setCollege(res.data))
      .catch(console.error);
  }, [params]);

  if (!college) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{college.name}</h1>
      <p>{college.location}</p>
      <p>Fees: ₹{college.fees}</p>
      <p>Rating: {college.rating}</p>
      <p>Placement: {college.placement_rate}%</p>

      <h3>Courses</h3>
      <ul>
        {college.courses?.map((c: string, i: number) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}