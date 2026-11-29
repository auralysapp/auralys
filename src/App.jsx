import Contribute from './Contribute';
import Home from './home/Home';
import FeaturesPage from './components/FeaturesPage';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfUse from './TermsOfUse';
import Reviews from './Reviews';
import Playground from './Playground';
import Brand from './Brand';

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/contribute') {
    return <Contribute />;
  }

  if (path === '/brand' || path === '/stories') {
    return <Brand />;
  }

  if (path === '/playground') {
  return <Playground />;
}

  if (path === '/reviews') {
  return <Reviews />;
}

  if (path === '/features') {
  return <FeaturesPage />;
}
 
  if (path === '/terms-of-use') {
  return <TermsOfUse />;
}

  if (path === '/privacy-policy') {
  return <PrivacyPolicy />;
}

  return <Home />;
}

export default App;
