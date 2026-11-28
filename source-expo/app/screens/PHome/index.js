import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, View, TouchableOpacity, StyleSheet } from "react-native";
import { BaseColor, BaseStyle, useTheme } from "@/config";
import * as Utils from "@/utils";
import { Header, Dashboard, SafeAreaView, Text, TabTag, Tag, Icon } from "@/components";
import styles from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { useFocusEffect } from "@react-navigation/native";

const PHome = (props) => {
  const dispatch = useDispatch();
  const { navigation } = props;
  const { t, i18n } = useTranslation();
  const { colors } = useTheme();

  const { authorizedFirms, selectedAuthorizedFirm } = useSelector((state) => state.user);
  const skipNextResetRef = useRef(false);
  const locale = i18n.language || "tr";
  const DashboardData = useMemo(() => [
    {
      type: 'declaration',
      data:
        [
          {
            id: 'declaration-count-by-year',
            chartType: 'card',
            title: t('total_number_of_decs'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'declaration-invoice-by-year',
            chartType: 'card',
            title: t('total_invoice_amount'),
            byParameter: t('last_five_years'),
            style: {
              height: "100%",
              width: (Utils.getWidthDevice() - 28),
              backgroundColor: "transparent",
            }
          },
          {
            id: 'declaration-value-by-year',
            chartType: 'card',
            title: t('total_value'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'declaration-tax-by-year',
            chartType: 'card',
            title: t('total_tax'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'declaration-by-type',
            chartType: 'pie',
            title: t('total_number_of_decs'),
            byParameter: t('by_dec_type'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'declaration-by-transport',
            chartType: 'pie',
            title: t('total_number_of_decs'),
            byParameter: t('by_transportation_type'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'declaration-by-month',
            chartType: 'bar',
            title: t('total_invoice_amount'),
            byParameter: t('by_month'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'declaration-by-supplier',
            chartType: 'progress',
            title: t('total_number_of_decs') + ' (Top 5)',
            byParameter: t('by_suppliers'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          }
        ]
    },
    {
      type: 'item',
      data:
        [
          {
            id: 'item-count-by-year',
            chartType: 'card',
            title: t('total_number_of_items'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'item-invoice-by-year',
            chartType: 'card',
            title: t('total_invoice_amount'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'item-value-by-year',
            chartType: 'card',
            title: t('total_value'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'item-packages-by-year',
            chartType: 'card',
            title: t('total_number_of_packages'),
            byParameter: t('last_five_years'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'item-by-type',
            chartType: 'pie',
            title: t('total_number_of_items'),
            byParameter: t('by_dec_type'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'item-by-transport',
            chartType: 'pie',
            title: t('total_number_of_items'),
            byParameter: t('by_transportation_type'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'item-by-month',
            chartType: 'bar',
            title: t('total_invoice_amount'),
            byParameter: t('by_month'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          },
          {
            id: 'item-by-supplier',
            chartType: 'progress',
            title: t('total_number_of_items') + ' (Top 5)',
            byParameter: t('by_suppliers'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent"
            }
          }
        ]
    },
    {
      type: 'tareks',
      data:
        [
          {
            id: 'tareks-declaration-count',
            chartType: 'card',
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'tareks-application-count',
            chartType: 'card',
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          }, {
            id: 'tareks-applications-by-month',
            chartType: 'bar',
            title: t('tareks_distribution'),
            byParameter: t('by_month'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'tareks-applications-by-status',
            chartType: 'bar',
            title: t('tareks_distribution'),
            byParameter: t('by_situation'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'tareks-monthly-change',
            chartType: 'bar',
            title: t('tareks_change'),
            byParameter: t('by_month'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          },
          {
            id: 'tareks-applications-by-origin',
            chartType: 'bar',
            title: t('tareks_distribution'),
            byParameter: t('by_origin'),
            style: {
              width: (Utils.getWidthDevice() - 28),
              height: "100%",
              backgroundColor: "transparent",
            }
          }
        ]
    },
  ]);

  const tabs = [
    {
      id: 'declaration',
      title: t('declaration'),
    },
    {
      id: 'item',
      title: t('item'),
    },
    {
      id: 'tareks',
      title: t('tareks'),
    },
  ];

  const [tab, setTab] = useState(tabs[0]);
  const dashboardData = DashboardData.filter((group) => group.type === tab.id);


  useFocusEffect(
    useCallback(() => {
      if (skipNextResetRef.current) {
        skipNextResetRef.current = false;
        return;
      }
      dispatch({ type: "DASHBOARD_INIT" });
    }, [dispatch])
  );

  const changeTab = (nextTab) => {
    if ((tab.id === 'tareks') !== (nextTab.id === 'tareks')) {
      dispatch({ type: 'DASHBOARD_INIT' });
    }
    setTab(nextTab);
  };

  useEffect(() => {
    const onChange = () => {
      setTab(tabs[0]);
    };
    i18n.on("languageChanged", onChange);
    return () => i18n.off("languageChanged", onChange);
  }, []);

  const renderContent = () => (
    <View style={{ flex: 1, backgroundColor: colors.card }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 16,
          paddingLeft: 8,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
          backgroundColor: colors.background
        }}
      >
        <View style={{ flex: 1, alignItems: "flex-start" }}>
          <Tag
            gray
            style={{
              borderRadius: 3,
              backgroundColor: colors.primary,
              paddingVertical: 3,
              height: 25,
            }}
            textStyle={{
              paddingHorizontal: 4,
              fontSize: 15,
              color: BaseColor.whiteColor,
            }}
            icon={<Icon name="filter" color={BaseColor.whiteColor} size={15} />}
            onPress={() => { skipNextResetRef.current = true; navigation.navigate("PDashboardFilter", { item: { tab: tab.id } }) }}
          >
            {t("filter")}
          </Tag>
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
          backgroundColor: colors.background,
          height: 40
        }}
      >
        <TabTag
          style={{}}
          tabs={tabs}
          tab={tab}
          onChange={changeTab}
        />
      </View>

      {!!dashboardData?.length && (
        <FlatList
          contentContainerStyle={styles.paddingFlatList}
          horizontal
          data={dashboardData}
          keyExtractor={(_item, index) => index.toString()}
          scrollEnabled={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
          renderItem={({ item }) => (
            <Dashboard
              data={item.data}
              key={`${tab.id}:${selectedAuthorizedFirm}`}
              companyId={selectedAuthorizedFirm}
              locale={locale}
              tab={tab.id}
              style={{ margin: 10, backgroundColor: colors.background, borderRadius: 10 }}
            />
          )}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={BaseStyle.safeAreaView} edges={["right", "top", "left"]}>
      <Header
        title={t("dashboard")}
        renderLeft={() => {
          if (!authorizedFirms) return null;
          const currentFirm = authorizedFirms.find((f) => f.musteriid == selectedAuthorizedFirm);

          return (
            <TouchableOpacity
              activeOpacity={0.8}
              style={[styles.container, { borderColor: colors.border }]}
              onPress={() => navigation.navigate("PAuthorizedFirmFilter")}
            >
              <Text
                numberOfLines={2}
                ellipsizeMode="tail" // Uzun isimlerin sonuna ... koyar ama genişlik arttığı için daha çok kelime sığar
                style={[styles.firmText, { color: colors.text }]}
              >
                {currentFirm?.name || t("select_firm")}
              </Text>
              <Icon
                name="angle-down"
                size={18}
                color={colors.text}
              />
            </TouchableOpacity>
          );
        }}
      />
      {renderContent()}
    </SafeAreaView>
  );
};

export default PHome;
