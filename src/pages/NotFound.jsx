import { Link } from "react-router-dom";
import { PageLayout } from "../components/PageLayout.jsx";
import { InfoPanel } from "../components/Section.jsx";

export const NotFound = () => {
    return (
        <PageLayout title="Page not found">
            <div className="mt-6">
                <InfoPanel>
                    This page doesn't exist or has moved. <Link to="/" className="link font-medium">Go back home →</Link>
                </InfoPanel>
            </div>
        </PageLayout>
    );
};
