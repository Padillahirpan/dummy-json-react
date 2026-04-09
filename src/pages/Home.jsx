import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import {
  Package,
  TrendingUp,
  Users,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";

const Home = () => {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* User Profile Card */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-grey-900">Your Profile</h2>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-grey-800 to-grey-900 rounded-2xl flex items-center justify-center text-white text-2xl font-semibold shadow-md">
            {user?.firstName?.[0] || user?.username?.[0] || "U"}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-grey-900">
              {user?.firstName} {user?.lastName}
            </h3>
            <p className="text-grey-600 mt-1">
              {user?.email || user?.username}
            </p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-grey-600">User ID:</span>
                <span className="font-medium text-grey-900 bg-grey-100 px-3 py-1 rounded-md">
                  {user?.id}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-grey-600">Role:</span>
                <span className="font-medium text-grey-900 bg-grey-100 px-3 py-1 rounded-md">
                  Administrator
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Home;
