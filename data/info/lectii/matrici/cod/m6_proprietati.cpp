#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("mat.in");
int n, a[21][21];

int main()
{
    fin >> n;
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
            fin >> a[i][j];

    bool simetrica = true;              // a[i][j] = a[j][i]; destul sa comparam deasupra diagonalei
    for (int i = 1; i <= n; i++)
        for (int j = i + 1; j <= n; j++)
            if (a[i][j] != a[j][i]) simetrica = false;
    cout << "simetrica: " << (simetrica ? "DA" : "NU") << "\n";

    int sa = 0;                         // puncte de sa: minim pe linie si maxim pe coloana
    for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
        {
            bool minLinie = true, maxColoana = true;
            for (int k = 1; k <= n; k++)
            {
                if (a[i][k] < a[i][j]) minLinie = false;
                if (a[k][j] > a[i][j]) maxColoana = false;
            }
            if (minLinie && maxColoana) sa++;
        }
    cout << "puncte sa: " << sa << "\n";

    int sortate = 0;                    // cate linii sunt sortate crescator
    for (int i = 1; i <= n; i++)
    {
        bool ok = true;
        for (int j = 1; j < n; j++)
            if (a[i][j] > a[i][j + 1]) ok = false;
        if (ok) sortate++;
    }
    cout << "linii sortate: " << sortate << "\n";

    int tr = 0;                         // urma: suma de pe diagonala principala
    for (int i = 1; i <= n; i++) tr += a[i][i];
    cout << "urma: " << tr << "\n";
    return 0;
}
