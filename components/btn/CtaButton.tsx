interface CtaButtonProps {
    link:string,
    label:string
}

function CtaButton({label,link}:CtaButtonProps){
  
    return <a href={link} aria-label={`${label} button`} className="bg-accent rounded-full hover:shadow-[0_0_26px_var(--accent)] active:shadow-[0_0_26px_var(--accent)] px-3 py-1 lg:px-8 lg:py-3 text-xs  transition-all duration-300 font-saira">{label}</a>
}

export default CtaButton;