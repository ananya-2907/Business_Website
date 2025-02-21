const GoogleMap = () => {
    return (
      <div className="w-full h-[400px] max-w-96">
        <iframe
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7001.207965952038!2d77.3905797!3d28.6161306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cefe00859df67%3A0xed9d4c0203faac25!2sG-221%2C%202nd%20Floor%2C%20G%20Block%2C%20Sector%2063%2C%20Noida%2C%20Chotpur%2C%20Uttar%20Pradesh%20201301!5e0!3m2!1sen!2sin!4v1708175849473!5m2!1sen!2sin"
        ></iframe>
      </div>
    );
  };

export default GoogleMap;