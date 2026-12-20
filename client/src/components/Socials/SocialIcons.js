import React from 'react';
import { faLinkedin, faInstagram, faGithub } from '@fortawesome/free-brands-svg-icons';
import IconButton from './IconButton';
import '../../assets/styles/main.scss';

// FontAwesome 6.6 free brands has no Substack icon, so define one in the
// same icon-definition format FontAwesomeIcon accepts (path from Simple Icons).
const faSubstack = {
  prefix: 'fab',
  iconName: 'substack',
  icon: [
    24,
    24,
    [],
    'e0a6',
    'M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z',
  ],
};

const SocialIcons = () => {
  return (
    <div className='SocialIcons'>
      <IconButton icon={faLinkedin} url="https://www.linkedin.com/in/jaden-patel/" />
      <IconButton icon={faInstagram} url="https://www.instagram.com/jadenpatel17/" />
      <IconButton icon={faGithub} url="https://github.com/jspace202" />
      <IconButton icon={faSubstack} url="https://substack.com/@jadenpatel" />
    </div>
  );
};

export default SocialIcons;
