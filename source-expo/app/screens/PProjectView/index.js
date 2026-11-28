import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, View } from 'react-native';
import {
  Header,
  Icon,
  SafeAreaView,
  Text
} from '@/components';
import { BaseStyle, useTheme } from '@/config';
import styles from './styles';
import { getDeclarationPDF } from '@/apis/declarationApi';
import { Buffer } from "buffer";
import PDF from "react-native-pdf";
import RNBlobUtil from 'react-native-blob-util';

const PDF_DIR = `${RNBlobUtil.fs.dirs.DocumentDir}/pdf-cache`;

const PProjectView = () => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const navigation = useNavigation();
  const route = useRoute();
  const [filePath, setFilePath] = useState();
  const [loadFailed, setLoadFailed] = useState(false);
  const item = route.params?.item;

  useEffect(() => {
    if (!item) return;
    let active = true;
    setFilePath(undefined);
    setLoadFailed(false);

    const loadPdf = async () => {
      // Android's PDF viewer interprets a colon in a local path as a URI scheme.
      const key = Buffer.from(JSON.stringify([item.beyannameid, item.arsivid])).toString('hex');
      const path = `${PDF_DIR}/${key}.pdf`;
      try {
        if (!(await RNBlobUtil.fs.exists(path))) {
          const response = await getDeclarationPDF(item.beyannameid, item.arsivid);
          if (!active) return;
          if (!(await RNBlobUtil.fs.exists(PDF_DIR))) {
            await RNBlobUtil.fs.mkdir(PDF_DIR);
          }
          await RNBlobUtil.fs.writeFile(path, Buffer.from(response).toString('base64'), 'base64');
        }
        if (active) setFilePath(`file://${path}`);
      } catch {
        if (active) setLoadFailed(true);
      }
    };
    loadPdf();
    return () => {
      active = false;
    };
  }, [item]);

  if (item) {
    return (
      <SafeAreaView style={[BaseStyle.safeAreaView, { flex: 1 }]} edges={['right', 'top', 'left']}>
        <Header
          title={item.refid}
          renderLeft={() => {
            return <Icon name="angle-left" size={20} color={colors.text} enableRTL={true} />;
          }}
          onPressLeft={() => {
            navigation.goBack();
          }}
        />

        {loadFailed && <Text style={styles.error}>{t('error_file_message')}</Text>}
        {!loadFailed && !filePath && <ActivityIndicator size="large" style={{ flex: 1 }} />}

        {!loadFailed && filePath && <View
          style={styles.container}>
          <PDF
            source={{ uri: filePath }}
            enablePaging={true}
            style={{
              flex: 1,
              backgroundColor: colors.background,
              width: '100%'
            }}
            onError={() => setLoadFailed(true)}
          />

        </View>}
      </SafeAreaView >
    );
  }
  return null;
 };

 export default PProjectView;
