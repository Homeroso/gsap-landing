'use client';
import navLinks from '../../constants/index'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react'


const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
        scrollTrigger: {
            trigger: 'nav',
            start: 'bottom top'
        }
    })

    navTween.fromTo('nav', 
        { backgroundColor: 'transparent' }, 
        { backgroundColor: '#00000050',
          duration: 1,
          backgroundFilter: 'blur(10px)',
          ease: 'power1.inOut'
        });
  });

  return (
    <nav className="flex items-center justify-between p-4 bg-black">
      <div>
        <a href="#home" className="flex items-center gap-2 text-slate-50">
            <img src="/images/logo.png" alt="Logo" className="w-8 h-8" />
            <p>Homeroso</p>
        </a>

        <ul>
            {navLinks.map((link) => (
                <li key={link.id}>
                    <a href={`#${link.id}`} className="text-slate-200">
                        {link.title}
                    </a>
                </li>
            ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
