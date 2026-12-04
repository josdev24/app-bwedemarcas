import axios from "axios";

const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : null;

const visitorId = () => {
  try {
    let id = localStorage.getItem("bwe_visitor");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("bwe_visitor", id);
    }
    return id;
  } catch {
    return null;
  }
};

export const registerView = async (slug) => {
  const id = visitorId();
  if (!API || !id) return null;
  try {
    const { data } = await axios.post(`${API}/views/${slug}`, { visitor_id: id });
    return typeof data?.readers === "number" ? data.readers : null;
  } catch {
    return null;
  }
};

export const fetchMostRead = async () => {
  if (!API) return [];
  try {
    const { data } = await axios.get(`${API}/most-read`, { params: { days: 7, limit: 4 } });
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};
