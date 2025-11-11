import { ButtonMobile } from "@alfalab/core-components/button/mobile";

import { Typography } from "@alfalab/core-components/typography";

import image1 from "./assets/1.png";
import feet from "./assets/feet.png";
import magRight from "./assets/mag_right.png";
import gear from "./assets/gear.png";
import whiteCheckMark from "./assets/white_check_mark.png";
import bulb from "./assets/bulb.png";
import { LS, LSKeys } from "./ls";
import { appSt } from "./style.css";
import { Gap } from "@alfalab/core-components/gap";
import { LockOpenLineMIcon } from "@alfalab/icons-glyph/LockOpenLineMIcon";
import { Accordion } from "@alfalab/core-components/accordion";
import { Space } from "@alfalab/core-components/space";

const deepLink =
  "alfabank://sdui_screen?screenName=InvestmentLongread&fromCurrent=true&shouldUseBottomSafeArea=true&shouldUseBottomSafeArea=true&endpoint=v1/invest-main-screen-view/investment-longread/55160%3flocation=AM_WN_MAIN%26campaignCode=ONB_ME2ME_S1";

const Redirect = () => {
  window.location.href = deepLink;

  return null;
};

export const App = () => {
  const submit = () => {
    window.gtag("event", "6719_get_sub", {
      variant_name: "6719_1",
    });

    LS.setItem(LSKeys.ShowThx, true);
  };

  if (LS.getItem(LSKeys.ShowThx, false)) {
    return <Redirect />;
  }

  return (
    <>
      <div className={appSt.container}>
        <img
          src={image1}
          alt="Картинка Альфа-Смарт"
          style={{ borderRadius: "16px" }}
        />

        <Gap size={16} />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Typography.Title tag="h1" view="small">
            На карте снова нет денег?
          </Typography.Title>
        </div>

        <Gap size={16} />

        <Typography.Text>
          За 3 минуты освойте навык, который поможет всегда быть при деньгах: на
          кассе в магазине, во время шоппинга и такси. Неловких ситуаций с
          оплатой станет меньше, а вы сэкономите минуты и даже часы на
          постоянных переводах себе из других банков.
        </Typography.Text>

        <Gap size={16} />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            padding: "16px",
            borderRadius: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#F8F8F8",
              padding: "12px",
              borderRadius: "16px",
            }}
          >
            <LockOpenLineMIcon />
          </div>
          <Typography.Text view="primary-small">
            Ваш новый навык — автоплатежи. Рассказываем, как подключить
            бесплатно:
          </Typography.Text>
        </div>

        <Gap size={16} />

        <Space fullWidth={true}>
          <Accordion
            header={
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <img src={feet} alt="" width="24px" height="24px" />
                <Typography.Text view="primary-small">
                  Шаг 1: Зайдите на главную
                </Typography.Text>
              </div>
            }
          >
            <Typography.Text
              view="primary-small"
              style={{ marginRight: "auto" }}
            >
              В приложении или Альфа-Онлайн нажмите на иконку лупы
            </Typography.Text>
          </Accordion>
          <Accordion
            header={
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <img src={magRight} alt="" width="24px" height="24px" />
                <Typography.Text view="primary-small">
                  Шаг 2: Воспользуйтесь поиском
                </Typography.Text>
              </div>
            }
          >
            <Typography.Text
              view="primary-small"
              style={{ marginRight: "auto" }}
            >
              Введите Автоплатежи и перейдите в раздел
            </Typography.Text>
          </Accordion>
          <Accordion
            header={
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <img src={gear} alt="" width="24px" height="24px" />
                <Typography.Text view="primary-small">
                  Шаг 3: Настройка автоплатежа
                </Typography.Text>
              </div>
            }
          >
            <Typography.Text
              view="primary-small"
              style={{ marginRight: "auto" }}
            >
              Нажмите «+» → Автопополнение из другого банка. Выберите, откуда
              обычно отправляете себе деньги, укажите сумму и частоту переводов
            </Typography.Text>
          </Accordion>
          <Accordion
            header={
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <img src={whiteCheckMark} alt="" width="24px" height="24px" />
                <Typography.Text view="primary-small">
                  Шаг 4: Создайте платёж
                </Typography.Text>
              </div>
            }
          >
            <Typography.Text
              view="primary-small"
              style={{ marginRight: "auto" }}
            >
              Тут все просто 🙂
            </Typography.Text>
          </Accordion>
          <Accordion
            header={
              <div
                style={{ display: "flex", gap: "16px", alignItems: "center" }}
              >
                <img src={bulb} alt="" width="24px" height="24px" />
                <Typography.Text view="primary-small">
                  Шаг 5: Автоматизируйте
                </Typography.Text>
              </div>
            }
          >
            <Typography.Text
              view="primary-small"
              style={{ marginRight: "auto" }}
            >
              Отключите подтверждение операций. Так переводы будут приходить
              автоматически, а вам не придётся каждый раз вводить код. Отключить
              подтверждения можно в настройках приложения другого банка или
              через поддержку
            </Typography.Text>
          </Accordion>
        </Space>

        <Gap size={32} />

        <Typography.Text>
          Поздравляем, вы почти освоили новый навык! Осталось закрепить его на
          практике: создайте свой первый автоплатёж на 250 ₽. Частоту можете
          выбрать любую.
        </Typography.Text>
      </div>

      <Gap size={96} />

      <div className={appSt.bottomBtn}>
        <ButtonMobile block view="primary" href={deepLink} onClick={submit}>
          Закрепить скил
        </ButtonMobile>
      </div>
    </>
  );
};
