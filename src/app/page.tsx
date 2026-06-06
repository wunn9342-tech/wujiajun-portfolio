import Image from "next/image";
import { Reveal } from "@/components/reveal";
import {
  capabilities,
  creativeProjects,
  experiences,
  metrics,
} from "@/data/portfolio";

const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

const Download = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18">
    <path d="M10 3v9m0 0 4-4m-4 4L6 8M4 16h12" fill="none" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="返回首页">
          WJJ<span>.</span>
        </a>
        <nav aria-label="主导航">
          <a href="#experience">经历</a>
          <a href="#skills">能力</a>
          <a href="#work">作品</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow">
                <span />
                运营实习生 · 内容 / 用户 / 电商
              </p>
              <h1 id="hero-title">
                把用户洞察，
                <br />
                变成<span>增长结果。</span>
              </h1>
              <p className="hero-intro">
                我是吴佳俊，一名具备真实交易闭环与内容增长经验的运营新人。
                擅长从用户需求出发，连接内容、转化与复盘，让每一步运营动作都有依据。
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="mailto:3222629041@qq.com">
                  联系我 <ArrowUpRight />
                </a>
                <a
                  className="button button-secondary"
                  href="/resume/wu-jiajun-resume-public.pdf"
                  download
                >
                  下载简历 <Download />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className="portrait-wrap" delay={120}>
            <div className="portrait-card">
              <div className="portrait-label">
                OPEN TO WORK · 2026
              </div>
              <Image
                src="/images/wujiajun-portrait.png"
                alt="吴佳俊个人照片"
                fill
                priority
                sizes="(max-width: 760px) 90vw, 430px"
                className="portrait-image"
              />
              <div className="portrait-footer">
                <span>江西 · 南昌</span>
                <span>本科在读</span>
              </div>
            </div>
            <div className="orbit-note">保持好奇，持续复盘</div>
          </Reveal>
        </section>

        <section className="metrics section-shell" aria-label="核心成果">
          {metrics.map((metric, index) => (
            <Reveal className="metric" delay={index * 70} key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              <p>{metric.detail}</p>
            </Reveal>
          ))}
        </section>

        <section className="section-shell section-block" id="experience">
          <Reveal className="section-heading">
            <p className="section-index">01 / 经历</p>
            <h2>我做过什么，<br />以及带来了什么。</h2>
            <p>从个人电商到校园内容团队，我习惯把模糊目标拆成可执行、可复盘的完整链路。</p>
          </Reveal>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <Reveal className="experience-card" delay={index * 80} key={experience.title}>
                <div className="experience-meta">
                  <span>0{index + 1}</span>
                  <time>{experience.period}</time>
                </div>
                <div className="experience-body">
                  <p className="experience-type">{experience.type}</p>
                  <h3>{experience.title}</h3>
                  <p>{experience.summary}</p>
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                <div className="experience-result">{experience.result}</div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-shell">
            <Reveal className="section-heading section-heading-light">
              <p className="section-index">02 / 能力</p>
              <h2>既能想清楚，<br />也能做落地。</h2>
            </Reveal>
            <div className="capability-grid">
              {capabilities.map((capability, index) => (
                <Reveal className="capability-card" delay={index * 55} key={capability.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <div>{capability.tools.join(" · ")}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell section-block" id="work">
          <Reveal className="section-heading work-heading">
            <div>
              <p className="section-index">03 / 创意实践</p>
              <h2>用新工具，<br />拓展表达边界。</h2>
            </div>
            <p>除运营实践外，我也持续使用 AI 与代码工具完成动态视觉实验，探索更高效的内容生产方式。</p>
          </Reveal>

          <div className="project-grid">
            {creativeProjects.map((project, index) => (
              <Reveal className="project-card" delay={index * 100} key={project.title}>
                <div className={`project-image project-image-${index + 1}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 760px) 92vw, 50vw"
                  />
                </div>
                <div className="project-copy">
                  <div>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <small>{project.stack.join(" / ")}</small>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell">
            <Reveal>
              <p className="section-index">04 / 联系</p>
              <h2>期待把想法，<br />一起做成结果。</h2>
              <p className="contact-copy">
                正在寻找内容运营、用户运营、电商运营方向的实习机会。
                欢迎通过邮箱与我联系。
              </p>
              <a className="email-link" href="mailto:3222629041@qq.com">
                3222629041@qq.com <ArrowUpRight />
              </a>
            </Reveal>
            <div className="contact-footer">
              <span>吴佳俊 · 个人求职网站</span>
              <span>Built with curiosity &amp; care.</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
