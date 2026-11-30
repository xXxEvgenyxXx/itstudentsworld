import { Typography, Row, Col, Card, Divider } from "antd";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import s from "./AboutPage.module.scss";

const { Title, Paragraph, Text } = Typography;

export function AboutPage() {
  return (
    <div className={s.pageWrapper}>
      <div className={s.container}>
        {/* Заголовок и вступление */}
        <section className={s.heroSection}>
          <Title level={1} className={s.mainTitle}>
            Добро пожаловать в{" "}
            <span className={s.highlight}>Мир студента IT</span>
          </Title>
          <Paragraph className={s.leadText}>
            Мы — уникальный ролевой (RP) проект в Minecraft, посвященный
            железнодорожной тематике. Наш сервер создан для тех, кто любит
            строить, проектировать инфраструктуру и погружаться в атмосферу
            настоящих пассажирских перевозок.
          </Paragraph>
        </section>

        <Divider className={s.divider} />

        {/* Основная информация */}
        <Row gutter={[32, 32]} className={s.infoSection}>
          <Col xs={24} md={12}>
            <Card className={s.infoCard} bordered={false}>
              <Title level={3} className={s.sectionTitle}>
                <InfoCircleOutlined /> Наш мир
              </Title>
              <Paragraph className={s.text}>
                Столица нашего сервера — город <strong>Студентовск</strong>. Это
                крупный транспортный узел, где уже работают первые линии метро и
                центральный вокзал.
              </Paragraph>
              <Paragraph className={s.text}>
                Мы используем мод{" "}
                <strong>Minecraft Transit Railway (MTR)</strong>, который
                добавляет в игру реалистичные поезда, депо, системы сигнализации
                и расписания.
              </Paragraph>
              <Paragraph className={s.text}>
                Вы можете не только стать пассажиром, но и основать свой
                собственный город, проложить к нему железную дорогу и стать его
                мэром.
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} md={12}>
            <Card className={s.infoCard} bordered={false}>
              <Title level={3} className={s.sectionTitle}>
                <CheckCircleOutlined /> Принцип честной игры
              </Title>
              <Paragraph className={s.text}>
                Мы выступаем за честную игру. Вся внутриигровая косметика
                (плащи, шляпы), которую можно приобрести в нашем магазине,{" "}
                <strong>не дает никаких игровых преимуществ</strong>.
              </Paragraph>
              <Paragraph className={s.text}>
                Она не влияет на баланс и не дает преимуществ в строительстве.
                Это исключительно способ самовыражения и визуальной кастомизации
                вашего персонажа.
              </Paragraph>
            </Card>
          </Col>
        </Row>

        {/* Правила сервера */}
        <section className={s.rulesSection}>
          <Card className={s.rulesCard} bordered={false}>
            <Title level={2} className={s.rulesTitle}>
              <CloseCircleOutlined /> Правила и запреты
            </Title>
            <Paragraph className={s.rulesLead}>
              Чтобы игра оставалась комфортной для всех, на сервере строго
              запрещены следующие действия:
            </Paragraph>

            <ul className={s.rulesList}>
              <li>
                <Text className={s.ruleItem}>
                  <strong>Гриферство и вандализм.</strong> Разрушение чужих
                  построек, кража ресурсов из сундуков, а также порча
                  инфраструктуры (рельсов, станций) без разрешения владельца.
                </Text>
              </li>
              <li>
                <Text className={s.ruleItem}>
                  <strong>Использование читов и запрещенных модов.</strong>{" "}
                  Любые программы, дающие нечестное преимущество (X-Ray, Fly,
                  KillAura и т.д.), будут приводить к бессрочному бану.
                </Text>
              </li>
              <li>
                <Text className={s.ruleItem}>
                  <strong>Мошенничество.</strong> Обман других игроков, попытки
                  скама при обмене ресурсами или внутриигровой валютой.
                </Text>
              </li>
              <li>
                <Text className={s.ruleItem}>
                  <strong>Токсичное поведение.</strong> Оскорбления, разжигание
                  конфликтов на национальной или религиозной почве, спам в чате.
                </Text>
              </li>
              <li>
                <Text className={s.ruleItem}>
                  <strong>
                    Игровые логины, нарушающие законодательство Российской
                    Федерации (логины, содержащие пропаганду
                    нацизма/терроризма/экстремизма и т.п.).
                  </strong>{" "}
                  Аккаунты с такими игровыми логинами будут бессрочно
                  заблокированы без права на разблокировку.
                </Text>
              </li>
            </ul>

            <Paragraph className={s.rulesFooter}>
              Незнание правил не освобождает от ответственности. Администрация
              оставляет за собой право блокировать аккаунты нарушителей без
              предупреждения.
            </Paragraph>
          </Card>
        </section>
      </div>
    </div>
  );
}
