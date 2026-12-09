import "./About.css"
import girl from "../../assets/girl.svg"



const about = () => {
  return (
    <section className="about">
      <div className="about__content">
        <h2 className="about__title">Acerca de mi </h2>
        <p className="about__paragraph">Soy desarrollador</p>
        <p className="about__paragraph">Aprendizaje continuo</p>
        <a href="#" className="btn btn__light">ver mi GitHub</a>

      </div>
      <figure className="about__figure">
        <img src={girl} alt="developer" className="About Picture"/>
      </figure>
    </section>
  )
}

export default about