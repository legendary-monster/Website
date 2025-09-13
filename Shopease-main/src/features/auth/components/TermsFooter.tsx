
import { Link } from "react-router-dom";

const TermsFooter = () => {
  return (
    <div className="mt-6 text-center text-sm text-gray-500">
      <p>
        By continuing, you agree to our{" "}
        <Link to="/terms" className="text-shop-blue hover:underline">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link to="/privacy" className="text-shop-blue hover:underline">
          Privacy Policy
        </Link>
      </p>
    </div>
  );
};

export default TermsFooter;
