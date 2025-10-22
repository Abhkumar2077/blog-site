import './About.css'

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <div className="about-content">
          <h1>About BlogSite</h1>
          <div className="about-text">
            <p>
              Welcome to BlogSite, a modern platform for writers and readers to connect, 
              share ideas, and explore new perspectives.
            </p>
            <p>
              Our mission is to create a space where knowledge meets creativity, and 
              where every voice can be heard. Whether you're a seasoned writer or just 
              starting your blogging journey, BlogSite provides the tools and community 
              you need to succeed.
            </p>
            <h2>What We Offer</h2>
            <ul>
              <li>Easy-to-use writing interface</li>
              <li>Engaging community features</li>
              <li>Beautiful, responsive design</li>
              <li>Powerful content discovery</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About